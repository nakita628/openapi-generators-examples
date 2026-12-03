import { t, type UnwrapSchema } from 'elysia'

export const GetSuggestedFollowsAllModel = {
  getGet_suggested_follows_allQuery: t.Object({
    in_onboarding: t.Optional(t.Boolean()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type GetSuggestedFollowsAllModel = {
  [k in keyof typeof GetSuggestedFollowsAllModel]: UnwrapSchema<
    (typeof GetSuggestedFollowsAllModel)[k]
  >
}
