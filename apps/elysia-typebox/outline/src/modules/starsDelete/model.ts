import { t, type UnwrapSchema } from 'elysia'

export const StarsDeleteModel = {
  starsDeleteBody: t.Object({ id: t.String({ format: 'uuid' }) }),
  starsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  starsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type StarsDeleteModel = {
  [k in keyof typeof StarsDeleteModel]: UnwrapSchema<(typeof StarsDeleteModel)[k]>
}
