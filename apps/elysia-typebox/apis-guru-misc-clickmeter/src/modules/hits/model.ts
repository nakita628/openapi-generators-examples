import { t, type UnwrapSchema } from 'elysia'

export const HitsModel = {
  Hits_GetHitsQuery: t.Object({
    timeframe: t.UnionEnum(
      [
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ],
      { default: undefined },
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.String()),
    fromDay: t.Optional(t.String()),
    toDay: t.Optional(t.String()),
    filter: t.Optional(
      t.UnionEnum(['spiders', 'uniques', 'nonuniques', 'conversions'], { default: undefined }),
    ),
  }),
} as const

export type HitsModel = { [k in keyof typeof HitsModel]: UnwrapSchema<(typeof HitsModel)[k]> }
