import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, ShareSchema } from '../../components/schemas'

export const SharesCreateModel = {
  sharesCreateBody: t.Union([t.Unknown(), t.Unknown()]),
  sharesCreateResponse200: t.Object({
    data: t.Optional(ShareSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  sharesCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type SharesCreateModel = {
  [k in keyof typeof SharesCreateModel]: UnwrapSchema<(typeof SharesCreateModel)[k]>
}
