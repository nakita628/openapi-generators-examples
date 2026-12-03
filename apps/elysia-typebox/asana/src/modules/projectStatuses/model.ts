import { t, type UnwrapSchema } from 'elysia'
import { EmptyResponseSchema, ProjectStatusResponseSchema } from '../../components/schemas'

export const ProjectStatusesModel = {
  getProjectStatusParams: t.Object({ project_status_gid: t.String() }),
  getProjectStatusQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'author',
            'author.name',
            'color',
            'created_at',
            'created_by',
            'created_by.name',
            'html_text',
            'modified_at',
            'text',
            'title',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getProjectStatusResponse200: t.Object({ data: t.Optional(ProjectStatusResponseSchema) }),
  deleteProjectStatusParams: t.Object({ project_status_gid: t.String() }),
  deleteProjectStatusQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteProjectStatusResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type ProjectStatusesModel = {
  [k in keyof typeof ProjectStatusesModel]: UnwrapSchema<(typeof ProjectStatusesModel)[k]>
}
