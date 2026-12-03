import { t, type UnwrapSchema } from 'elysia'

export const GetUsersForTopicModel = {
  getGet_users_for_topicQuery: t.Object({
    topic_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type GetUsersForTopicModel = {
  [k in keyof typeof GetUsersForTopicModel]: UnwrapSchema<(typeof GetUsersForTopicModel)[k]>
}
