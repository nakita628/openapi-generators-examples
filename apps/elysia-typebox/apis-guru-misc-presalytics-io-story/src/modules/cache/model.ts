import { t, type UnwrapSchema } from 'elysia'

export const CacheModel = {
  cache_nonce_getParams: t.Object({ nonce: t.String({ format: 'uuid' }) }),
} as const

export type CacheModel = { [k in keyof typeof CacheModel]: UnwrapSchema<(typeof CacheModel)[k]> }
