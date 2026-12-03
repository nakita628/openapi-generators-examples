import { t, type UnwrapSchema } from 'elysia'

export const GetFollowingModel = { postGet_followingBody: t.Object({}) } as const

export type GetFollowingModel = {
  [k in keyof typeof GetFollowingModel]: UnwrapSchema<(typeof GetFollowingModel)[k]>
}
