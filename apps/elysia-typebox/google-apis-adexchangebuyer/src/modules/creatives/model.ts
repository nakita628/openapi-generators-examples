import { t, type UnwrapSchema } from 'elysia'

export const CreativesModel = {
  adexchangebuyerCreativesListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    accountId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    buyerCreativeId: t.Optional(t.Array(t.String())),
    dealsStatusFilter: t.Optional(
      t.UnionEnum(['approved', 'conditionally_approved', 'disapproved', 'not_checked'], {
        default: undefined,
      }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    openAuctionStatusFilter: t.Optional(
      t.UnionEnum(['approved', 'conditionally_approved', 'disapproved', 'not_checked'], {
        default: undefined,
      }),
    ),
    pageToken: t.Optional(t.String()),
  }),
  adexchangebuyerCreativesInsertQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerCreativesGetParams: t.Object({
    accountId: t.Integer({ maximum: 9007199254740991 }),
    buyerCreativeId: t.String(),
  }),
  adexchangebuyerCreativesGetQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerCreativesAddDealParams: t.Object({
    accountId: t.Integer({ maximum: 9007199254740991 }),
    buyerCreativeId: t.String(),
    dealId: t.String(),
  }),
  adexchangebuyerCreativesAddDealQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerCreativesListDealsParams: t.Object({
    accountId: t.Integer({ maximum: 9007199254740991 }),
    buyerCreativeId: t.String(),
  }),
  adexchangebuyerCreativesListDealsQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerCreativesRemoveDealParams: t.Object({
    accountId: t.Integer({ maximum: 9007199254740991 }),
    buyerCreativeId: t.String(),
    dealId: t.String(),
  }),
  adexchangebuyerCreativesRemoveDealQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type CreativesModel = {
  [k in keyof typeof CreativesModel]: UnwrapSchema<(typeof CreativesModel)[k]>
}
