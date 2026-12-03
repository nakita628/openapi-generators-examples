import { t, type UnwrapSchema } from 'elysia'

export const BitsModel = {
  getBitsLeaderboardQuery: t.Object({
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    period: t.Optional(
      t.UnionEnum(['day', 'week', 'month', 'year', 'all'], { default: undefined }),
    ),
    started_at: t.Optional(t.Date()),
    user_id: t.Optional(t.String()),
  }),
  getCheermotesQuery: t.Object({ broadcaster_id: t.Optional(t.String()) }),
  getCustomPowerUpQuery: t.Object({
    broadcaster_id: t.String(),
    id: t.Optional(t.Array(t.String())),
  }),
  getExtensionBitsProductsQuery: t.Object({ should_include_all: t.Optional(t.Boolean()) }),
} as const

export type BitsModel = { [k in keyof typeof BitsModel]: UnwrapSchema<(typeof BitsModel)[k]> }
