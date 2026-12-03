import { t, type UnwrapSchema } from 'elysia'

export const CacheModel = {
  getCacheHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
  getCacheByValueParams: t.Object({ value: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type CacheModel = { [k in keyof typeof CacheModel]: UnwrapSchema<(typeof CacheModel)[k]> }
