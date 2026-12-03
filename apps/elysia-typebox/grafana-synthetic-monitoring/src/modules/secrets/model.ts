import { t, type UnwrapSchema } from 'elysia'
import { SecretWithMetadataSchema } from '../../components/schemas'

export const SecretsModel = {
  listSecretsResponse200: t.Object({ secrets: t.Array(SecretWithMetadataSchema) }),
  findSecretsByLabelsResponse200: t.Object({ secrets: t.Array(SecretWithMetadataSchema) }),
  getSecretByIdParams: t.Object({ id: t.String() }),
  updateSecretParams: t.Object({ id: t.String() }),
  deleteSecretParams: t.Object({ id: t.String() }),
  decryptSecretByIdParams: t.Object({ id: t.String() }),
} as const

export type SecretsModel = {
  [k in keyof typeof SecretsModel]: UnwrapSchema<(typeof SecretsModel)[k]>
}
