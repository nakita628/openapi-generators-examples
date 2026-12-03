import { t, type UnwrapSchema } from 'elysia'

export const CacheModel = {
  cachedHeaders: t.Object({
    'if-modified-since': t.Optional(t.Date()),
    'if-none-match': t.Optional(t.String()),
  }),
} as const

export type CacheModel = { [k in keyof typeof CacheModel]: UnwrapSchema<(typeof CacheModel)[k]> }
