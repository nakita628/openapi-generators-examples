import { t, type UnwrapSchema } from 'elysia'

export const GetOnlineFriendsModel = { postGet_online_friendsBody: t.Object({}) } as const

export type GetOnlineFriendsModel = {
  [k in keyof typeof GetOnlineFriendsModel]: UnwrapSchema<(typeof GetOnlineFriendsModel)[k]>
}
