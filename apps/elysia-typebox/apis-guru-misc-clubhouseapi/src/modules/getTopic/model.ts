import { t, type UnwrapSchema } from 'elysia'

export const GetTopicModel = { postGet_topicBody: t.Object({}) } as const

export type GetTopicModel = {
  [k in keyof typeof GetTopicModel]: UnwrapSchema<(typeof GetTopicModel)[k]>
}
