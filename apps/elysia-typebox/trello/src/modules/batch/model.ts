import { t, type UnwrapSchema } from 'elysia'

export const BatchModel = { getBatchQuery: t.Object({ urls: t.String() }) } as const

export type BatchModel = { [k in keyof typeof BatchModel]: UnwrapSchema<(typeof BatchModel)[k]> }
