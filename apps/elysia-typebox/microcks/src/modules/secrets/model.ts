import { t, type UnwrapSchema } from 'elysia'
import { SecretSchema } from '../../components/schemas'

export const SecretsModel = {
  GetSecretsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetSecretsResponse200: t.Array(SecretSchema),
  GetSecretParams: t.Object({ id: t.String() }),
  UpdateSecretParams: t.Object({ id: t.String() }),
  DeleteSecretParams: t.Object({ id: t.String() }),
} as const

export type SecretsModel = {
  [k in keyof typeof SecretsModel]: UnwrapSchema<(typeof SecretsModel)[k]>
}
