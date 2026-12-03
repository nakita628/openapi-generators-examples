import { t, type UnwrapSchema } from 'elysia'

export const TopicModel = {
  topic_topic__topic_name__getParams: t.Object({ topic_name: t.String({ title: 'Topic Name' }) }),
  topic_topic__topic_name__getQuery: t.Object({
    message: t.Optional(t.String({ title: 'Message' })),
    base64_message: t.Optional(t.String({ title: 'Base64 Message' })),
  }),
  topic_topic__topic_name__getHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
  topic_topic__topic_name__getResponse200: t.Unknown(),
} as const

export type TopicModel = { [k in keyof typeof TopicModel]: UnwrapSchema<(typeof TopicModel)[k]> }
