import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  get_project_resourceParams: t.Object({ project_id: t.String() }),
  delete_project_resourceParams: t.Object({ project_id: t.String() }),
  patch_project_resourceParams: t.Object({ project_id: t.String() }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
