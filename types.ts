export interface Service {
  id: string;
  title: string;
  summary: string;
  description: React.ReactNode;
  icon: React.ElementType;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  category: string;
  completionDate: string;
  status: 'مكتمل' | 'قيد التنفيذ' | 'مخطط له';
  value: string;
}