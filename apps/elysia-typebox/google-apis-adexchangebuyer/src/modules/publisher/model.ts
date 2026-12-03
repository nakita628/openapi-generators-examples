import { t, type UnwrapSchema } from 'elysia'

export const PublisherModel = {
  adexchangebuyerPubprofilesListParams: t.Object({
    accountId: t.Integer({ maximum: 9007199254740991 }),
  }),
  adexchangebuyerPubprofilesListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type PublisherModel = {
  [k in keyof typeof PublisherModel]: UnwrapSchema<(typeof PublisherModel)[k]>
}
