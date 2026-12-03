import { t, type UnwrapSchema } from 'elysia'
import { StatSchema, TopicSchema } from '../../components/schemas'

export const RestMethodFlickrGroupsDiscussTopicsGetinfoModel = {
  getGroupTopicByIDQuery: t.Object({
    api_key: t.String(),
    group_id: t.Optional(t.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
    topic_id: t.String({ pattern: '^[0-9]+$' }),
  }),
  getGroupTopicByIDResponse200: t.Object({
    stat: t.Optional(StatSchema),
    topic: t.Optional(TopicSchema),
  }),
} as const

export type RestMethodFlickrGroupsDiscussTopicsGetinfoModel = {
  [k in keyof typeof RestMethodFlickrGroupsDiscussTopicsGetinfoModel]: UnwrapSchema<
    (typeof RestMethodFlickrGroupsDiscussTopicsGetinfoModel)[k]
  >
}
