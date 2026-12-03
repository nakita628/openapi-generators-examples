import { t, type UnwrapSchema } from 'elysia'

export const V2Model = { HashtagsCleanerQuery: t.Object({ post: t.String() }) } as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
