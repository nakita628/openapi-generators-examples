import { t, type UnwrapSchema } from 'elysia'

export const FollowModel = { postFollowBody: t.Object({}) } as const

export type FollowModel = { [k in keyof typeof FollowModel]: UnwrapSchema<(typeof FollowModel)[k]> }
