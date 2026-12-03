import { t, type UnwrapSchema } from 'elysia'

export const FeedModel = {
  getFeedV3CalendarSonarrIcsQuery: t.Object({
    pastDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 7 }),
    ),
    futureDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 28 }),
    ),
    tags: t.Optional(t.String({ default: '' })),
    unmonitored: t.Optional(t.Boolean({ default: false })),
    premieresOnly: t.Optional(t.Boolean({ default: false })),
    asAllDay: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type FeedModel = { [k in keyof typeof FeedModel]: UnwrapSchema<(typeof FeedModel)[k]> }
