import { t, type UnwrapSchema } from 'elysia'

export const TopicSentimentModel = {
  topicSentimentQuery: t.Object({
    domain: t.Optional(
      t.UnionEnum(['Ecom', 'Employee', 'Hotel', 'Restaurant'], { default: undefined }),
    ),
  }),
} as const

export type TopicSentimentModel = {
  [k in keyof typeof TopicSentimentModel]: UnwrapSchema<(typeof TopicSentimentModel)[k]>
}
