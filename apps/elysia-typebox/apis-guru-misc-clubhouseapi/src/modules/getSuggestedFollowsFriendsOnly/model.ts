import { t, type UnwrapSchema } from 'elysia'

export const GetSuggestedFollowsFriendsOnlyModel = {
  postGet_suggested_follows_friends_onlyBody: t.Object({}),
} as const

export type GetSuggestedFollowsFriendsOnlyModel = {
  [k in keyof typeof GetSuggestedFollowsFriendsOnlyModel]: UnwrapSchema<
    (typeof GetSuggestedFollowsFriendsOnlyModel)[k]
  >
}
