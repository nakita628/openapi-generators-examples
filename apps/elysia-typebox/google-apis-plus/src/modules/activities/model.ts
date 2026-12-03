import { t, type UnwrapSchema } from 'elysia'

export const ActivitiesModel = {
  plusActivitiesSearchQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    query: t.String(),
    language: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 20 })),
    orderBy: t.Optional(t.UnionEnum(['best', 'recent'], { default: undefined })),
    pageToken: t.Optional(t.String()),
  }),
  plusActivitiesGetParams: t.Object({ activityId: t.String() }),
  plusActivitiesGetQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  plusCommentsListParams: t.Object({ activityId: t.String() }),
  plusCommentsListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 500 })),
    pageToken: t.Optional(t.String()),
    sortOrder: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
  }),
  plusPeopleListByActivityParams: t.Object({
    activityId: t.String(),
    collection: t.UnionEnum(['plusoners', 'resharers'], { default: undefined }),
  }),
  plusPeopleListByActivityQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    pageToken: t.Optional(t.String()),
  }),
} as const

export type ActivitiesModel = {
  [k in keyof typeof ActivitiesModel]: UnwrapSchema<(typeof ActivitiesModel)[k]>
}
