import { t, type UnwrapSchema } from 'elysia'
import { ProjectEntitySchema } from '../../components/schemas'

export const ProjectsModel = {
  GetProjectsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetProjectsResponse200: t.Array(ProjectEntitySchema),
  PostProjectsBody: t.Form({
    global_access: t.String({
      description: 'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
    }),
  }),
  GetProjectsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteProjectsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchProjectsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchProjectsIdBody: t.Form({
    global_access: t.String({
      description: 'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
    }),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
