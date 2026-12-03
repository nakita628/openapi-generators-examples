import { t, type UnwrapSchema } from 'elysia'
import { EmptyResponseSchema, ProjectStatusResponseSchema } from '../../components/schemas'

export const ProjectStatusesModel = {
  getProjectStatusParams: t.Object({ project_status_gid: t.String() }),
  getProjectStatusQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getProjectStatusResponse200: t.Object({ data: t.Optional(ProjectStatusResponseSchema) }),
  deleteProjectStatusParams: t.Object({ project_status_gid: t.String() }),
  deleteProjectStatusQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  deleteProjectStatusResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type ProjectStatusesModel = {
  [k in keyof typeof ProjectStatusesModel]: UnwrapSchema<(typeof ProjectStatusesModel)[k]>
}
