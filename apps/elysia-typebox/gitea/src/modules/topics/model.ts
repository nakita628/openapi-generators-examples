import { t, type UnwrapSchema } from 'elysia'

export const TopicsModel = {
  topicSearchQuery: t.Object({
    q: t.String(),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type TopicsModel = { [k in keyof typeof TopicsModel]: UnwrapSchema<(typeof TopicsModel)[k]> }
