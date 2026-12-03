import { t, type UnwrapSchema } from 'elysia'

export const TagModel = { getTagQuery: t.Object({ tag: t.String() }) } as const

export type TagModel = { [k in keyof typeof TagModel]: UnwrapSchema<(typeof TagModel)[k]> }
