import { t, type UnwrapSchema } from 'elysia'

export const AuthDeleteModel = {
  authDeleteBody: t.Object({}),
  authDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  authDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AuthDeleteModel = {
  [k in keyof typeof AuthDeleteModel]: UnwrapSchema<(typeof AuthDeleteModel)[k]>
}
