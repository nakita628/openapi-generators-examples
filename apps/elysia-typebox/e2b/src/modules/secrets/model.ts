import { t, type UnwrapSchema } from 'elysia'
import { SecretSchema } from '../../components/schemas'

export const SecretsModel = {
  getSecretsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 100 })),
  }),
  getSecretsResponse200: t.Array(SecretSchema),
  postSecretsHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
    ),
  }),
  getSecretsBySecretIDParams: t.Object({
    secretID: t.String({
      description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
    }),
  }),
  postSecretsBySecretIDParams: t.Object({
    secretID: t.String({
      description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
    }),
  }),
  deleteSecretsBySecretIDParams: t.Object({
    secretID: t.String({
      description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
    }),
  }),
} as const

export type SecretsModel = {
  [k in keyof typeof SecretsModel]: UnwrapSchema<(typeof SecretsModel)[k]>
}
