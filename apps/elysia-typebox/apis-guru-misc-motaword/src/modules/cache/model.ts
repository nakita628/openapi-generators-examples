import { t, type UnwrapSchema } from 'elysia'

export const CacheModel = { deleteCacheParams: t.Object({ key: t.String() }) } as const

export type CacheModel = { [k in keyof typeof CacheModel]: UnwrapSchema<(typeof CacheModel)[k]> }
