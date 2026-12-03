import { t, type UnwrapSchema } from 'elysia'
import { StatSchema, TopicReplySchema } from '../../components/schemas'

export const RestMethodFlickrGroupsDiscussRepliesGetinfoModel = {
  getGroupTopicRepliesByIDQuery: t.Object({
    api_key: t.String(),
    group_id: t.Optional(t.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
    topic_id: t.String({ pattern: '^[0-9]+$' }),
    reply_id: t.String({ pattern: '^[0-9]+$' }),
  }),
  getGroupTopicRepliesByIDResponse200: t.Object({
    reply: t.Optional(TopicReplySchema),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrGroupsDiscussRepliesGetinfoModel = {
  [k in keyof typeof RestMethodFlickrGroupsDiscussRepliesGetinfoModel]: UnwrapSchema<
    (typeof RestMethodFlickrGroupsDiscussRepliesGetinfoModel)[k]
  >
}
