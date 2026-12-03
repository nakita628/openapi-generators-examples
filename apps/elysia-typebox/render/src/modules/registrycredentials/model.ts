import { t, type UnwrapSchema } from 'elysia'
import {
  RegistryCredentialSchema,
  RegistryCredentialRegistrySchema,
} from '../../components/schemas'

export const RegistrycredentialsModel = {
  listRegistryCredentialsQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
    username: t.Optional(t.Array(t.String())),
    type: t.Optional(
      t.Array(
        t.UnionEnum(['GITHUB', 'GITLAB', 'DOCKER', 'GOOGLE_ARTIFACT', 'AWS_ECR'], {
          description: 'The registry to use this credential with',
          default: undefined,
        }),
      ),
    ),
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
  listRegistryCredentialsResponse200: t.Array(RegistryCredentialSchema),
  createRegistryCredentialBody: t.Object({
    registry: RegistryCredentialRegistrySchema,
    name: t.String(),
    username: t.String(),
    authToken: t.String(),
    ownerId: t.String(),
  }),
  retrieveRegistryCredentialParams: t.Object({ registryCredentialId: t.String() }),
  deleteRegistryCredentialParams: t.Object({ registryCredentialId: t.String() }),
  updateRegistryCredentialParams: t.Object({ registryCredentialId: t.String() }),
  updateRegistryCredentialBody: t.Object({
    registry: RegistryCredentialRegistrySchema,
    name: t.String(),
    username: t.String(),
    authToken: t.String(),
  }),
} as const

export type RegistrycredentialsModel = {
  [k in keyof typeof RegistrycredentialsModel]: UnwrapSchema<(typeof RegistrycredentialsModel)[k]>
}
