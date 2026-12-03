import { t, type UnwrapSchema } from 'elysia'

export const GetClubsForTopicModel = { postGet_clubs_for_topicBody: t.Object({}) } as const

export type GetClubsForTopicModel = {
  [k in keyof typeof GetClubsForTopicModel]: UnwrapSchema<(typeof GetClubsForTopicModel)[k]>
}
