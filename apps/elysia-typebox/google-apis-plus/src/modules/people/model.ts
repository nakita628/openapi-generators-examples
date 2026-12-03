import { t, type UnwrapSchema } from 'elysia'

export const PeopleModel = {
  plusPeopleSearchQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    query: t.String(),
    language: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    pageToken: t.Optional(t.String()),
  }),
  plusPeopleGetParams: t.Object({ userId: t.String() }),
  plusPeopleGetQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  plusActivitiesListParams: t.Object({ userId: t.String(), collection: t.Literal('public') }),
  plusActivitiesListQuery: t.Object({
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
  plusPeopleListParams: t.Object({
    userId: t.String(),
    collection: t.UnionEnum(['connected', 'visible'], { default: undefined }),
  }),
  plusPeopleListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    orderBy: t.Optional(t.UnionEnum(['alphabetical', 'best'], { default: undefined })),
    pageToken: t.Optional(t.String()),
  }),
} as const

export type PeopleModel = { [k in keyof typeof PeopleModel]: UnwrapSchema<(typeof PeopleModel)[k]> }
