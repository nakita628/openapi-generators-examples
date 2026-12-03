import { t, type UnwrapSchema } from 'elysia'

export const TimeModel = {
  getTimeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  getTimeHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getTimeResponse2XX: t.Array(t.Integer({ maximum: 9007199254740991 })),
} as const

export type TimeModel = { [k in keyof typeof TimeModel]: UnwrapSchema<(typeof TimeModel)[k]> }
