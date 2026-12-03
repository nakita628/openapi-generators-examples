import { t, type UnwrapSchema } from 'elysia'

export const CacheModel = { purge_sourceParams: t.Object({ source_id: t.String() }) } as const

export type CacheModel = { [k in keyof typeof CacheModel]: UnwrapSchema<(typeof CacheModel)[k]> }
