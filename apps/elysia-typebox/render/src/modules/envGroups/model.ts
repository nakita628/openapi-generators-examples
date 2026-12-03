import { t, type UnwrapSchema } from 'elysia'
import { EnvGroupMetaSchema } from '../../components/schemas'

export const EnvGroupsModel = {
  listEnvGroupsQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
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
  listEnvGroupsResponse200: t.Array(EnvGroupMetaSchema),
  retrieveEnvGroupParams: t.Object({ envGroupId: t.String() }),
  deleteEnvGroupParams: t.Object({ envGroupId: t.String() }),
  updateEnvGroupParams: t.Object({ envGroupId: t.String() }),
  linkServiceToEnvGroupParams: t.Object({ envGroupId: t.String(), serviceId: t.String() }),
  unlinkServiceFromEnvGroupParams: t.Object({ envGroupId: t.String(), serviceId: t.String() }),
  retrieveEnvGroupEnvVarParams: t.Object({ envGroupId: t.String(), envVarKey: t.String() }),
  updateEnvGroupEnvVarParams: t.Object({ envGroupId: t.String(), envVarKey: t.String() }),
  deleteEnvGroupEnvVarParams: t.Object({ envGroupId: t.String(), envVarKey: t.String() }),
  retrieveEnvGroupSecretFileParams: t.Object({ envGroupId: t.String(), envVarKey: t.String() }),
  updateEnvGroupSecretFileParams: t.Object({ envGroupId: t.String(), envVarKey: t.String() }),
  updateEnvGroupSecretFileBody: t.Object({ content: t.Optional(t.String()) }),
  deleteEnvGroupSecretFileParams: t.Object({ envGroupId: t.String(), envVarKey: t.String() }),
} as const

export type EnvGroupsModel = {
  [k in keyof typeof EnvGroupsModel]: UnwrapSchema<(typeof EnvGroupsModel)[k]>
}
