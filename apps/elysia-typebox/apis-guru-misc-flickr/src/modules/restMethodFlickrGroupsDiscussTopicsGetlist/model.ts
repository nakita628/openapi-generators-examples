import { t, type UnwrapSchema } from 'elysia'
import { TopicSchema } from '../../components/schemas'

export const RestMethodFlickrGroupsDiscussTopicsGetlistModel = {
  getGroupDiscussionsByIDQuery: t.Object({
    api_key: t.String(),
    group_id: t.Optional(t.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
    page: t.Optional(t.Number()),
    per_page: t.Optional(t.Number()),
  }),
  getGroupDiscussionsByIDResponse200: t.Object({
    iconfarm: t.Optional(t.Number()),
    iconserver: t.Optional(t.Number()),
    ispoolmoderated: t.Optional(t.Boolean()),
    lang: t.Optional(t.String()),
    members: t.Optional(t.Number()),
    name: t.Optional(t.String()),
    page: t.Optional(t.Number()),
    pages: t.Optional(t.Number()),
    per_page: t.Optional(t.Number()),
    privacy: t.Optional(t.Number()),
    topics: t.Optional(t.Array(TopicSchema)),
    total: t.Optional(t.Number()),
  }),
} as const

export type RestMethodFlickrGroupsDiscussTopicsGetlistModel = {
  [k in keyof typeof RestMethodFlickrGroupsDiscussTopicsGetlistModel]: UnwrapSchema<
    (typeof RestMethodFlickrGroupsDiscussTopicsGetlistModel)[k]
  >
}
