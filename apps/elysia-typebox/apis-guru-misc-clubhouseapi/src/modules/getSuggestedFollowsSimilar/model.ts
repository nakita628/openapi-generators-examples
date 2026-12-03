import { t, type UnwrapSchema } from 'elysia'

export const GetSuggestedFollowsSimilarModel = {
  postGet_suggested_follows_similarBody: t.Object({}),
} as const

export type GetSuggestedFollowsSimilarModel = {
  [k in keyof typeof GetSuggestedFollowsSimilarModel]: UnwrapSchema<
    (typeof GetSuggestedFollowsSimilarModel)[k]
  >
}
