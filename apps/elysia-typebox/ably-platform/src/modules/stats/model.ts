import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  getStatsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
    start: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: '100' })),
    end: t.Optional(t.String({ default: 'now' })),
    direction: t.Optional(t.UnionEnum(['forwards', 'backwards'], { default: 'backwards' })),
    unit: t.Optional(t.UnionEnum(['minute', 'hour', 'day', 'month'], { default: 'minute' })),
  }),
  getStatsHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getStatsResponse2XX: t.Object({}),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
