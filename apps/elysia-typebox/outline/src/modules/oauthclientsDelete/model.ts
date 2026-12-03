import { t, type UnwrapSchema } from 'elysia'

export const OauthclientsDeleteModel = {
  oauthClientsDeleteBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the OAuth client.' }),
  }),
  oauthClientsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  oauthClientsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type OauthclientsDeleteModel = {
  [k in keyof typeof OauthclientsDeleteModel]: UnwrapSchema<(typeof OauthclientsDeleteModel)[k]>
}
