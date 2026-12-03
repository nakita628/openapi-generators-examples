import { t, type UnwrapSchema } from 'elysia'
import { ProjectWithCursorSchema } from '../../components/schemas'

export const ProjectsModel = {
  listProjectsQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    updatedBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
    ownerId: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listProjectsResponse200: t.Array(ProjectWithCursorSchema),
  retrieveProjectParams: t.Object({ projectId: t.String() }),
  deleteProjectParams: t.Object({ projectId: t.String() }),
  updateProjectParams: t.Object({ projectId: t.String() }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
