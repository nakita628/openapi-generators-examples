import { t, type UnwrapSchema } from 'elysia'

export const OauthauthenticationsDeleteModel = {
  oauthAuthenticationsDeleteBody: t.Object({
    oauthClientId: t.String({ format: 'uuid' }),
    scope: t.Optional(t.Array(t.String())),
  }),
  oauthAuthenticationsDeleteResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
  }),
  oauthAuthenticationsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type OauthauthenticationsDeleteModel = {
  [k in keyof typeof OauthauthenticationsDeleteModel]: UnwrapSchema<
    (typeof OauthauthenticationsDeleteModel)[k]
  >
}
