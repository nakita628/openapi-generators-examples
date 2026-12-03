import { t, type UnwrapSchema } from 'elysia'
import { EnvironmentWithCursorSchema } from '../../components/schemas'

export const EnvironmentsModel = {
  listEnvironmentsQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
    projectId: t.Array(t.String()),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    updatedBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
    ownerId: t.Optional(t.Array(t.String())),
    environmentId: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listEnvironmentsResponse200: t.Array(EnvironmentWithCursorSchema),
  retrieveEnvironmentParams: t.Object({ environmentId: t.String() }),
  deleteEnvironmentParams: t.Object({ environmentId: t.String() }),
  updateEnvironmentParams: t.Object({ environmentId: t.String() }),
  addResourcesToEnvironmentParams: t.Object({ environmentId: t.String() }),
  removeResourcesFromEnvironmentParams: t.Object({ environmentId: t.String() }),
  removeResourcesFromEnvironmentQuery: t.Object({
    resourceIds: t.Array(
      t.String({
        description: 'The ID of an env group, a service, a Postgres database, or a Redis instance',
      }),
    ),
  }),
} as const

export type EnvironmentsModel = {
  [k in keyof typeof EnvironmentsModel]: UnwrapSchema<(typeof EnvironmentsModel)[k]>
}
