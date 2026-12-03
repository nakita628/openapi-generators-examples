import { t, type UnwrapSchema } from 'elysia'
import { OAuthClientSchema, PolicySchema } from '../../components/schemas'

export const OauthclientsRotateSecretModel = {
  oauthClientsRotateSecretBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the OAuth client.' }),
  }),
  oauthClientsRotateSecretResponse200: t.Object({
    data: t.Optional(OAuthClientSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  oauthClientsRotateSecretResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type OauthclientsRotateSecretModel = {
  [k in keyof typeof OauthclientsRotateSecretModel]: UnwrapSchema<
    (typeof OauthclientsRotateSecretModel)[k]
  >
}
