import { t, type UnwrapSchema } from 'elysia'

export const SentimentModel = {
  sentimentQuery: t.Object({ all: t.Optional(t.Boolean({ default: false })) }),
} as const

export type SentimentModel = {
  [k in keyof typeof SentimentModel]: UnwrapSchema<(typeof SentimentModel)[k]>
}
