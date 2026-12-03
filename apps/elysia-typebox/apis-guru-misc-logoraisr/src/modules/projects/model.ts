import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  projects_readParams: t.Object({ project_number: t.String() }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
