import { t, type UnwrapSchema } from 'elysia'

export const BillinginfoModel = {
  adexchangebuyerBillingInfoListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerBillingInfoGetParams: t.Object({
    accountId: t.Integer({ maximum: 9007199254740991 }),
  }),
  adexchangebuyerBillingInfoGetQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerBudgetGetParams: t.Object({ accountId: t.String(), billingId: t.String() }),
  adexchangebuyerBudgetGetQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerBudgetUpdateParams: t.Object({ accountId: t.String(), billingId: t.String() }),
  adexchangebuyerBudgetUpdateQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerBudgetPatchParams: t.Object({ accountId: t.String(), billingId: t.String() }),
  adexchangebuyerBudgetPatchQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type BillinginfoModel = {
  [k in keyof typeof BillinginfoModel]: UnwrapSchema<(typeof BillinginfoModel)[k]>
}
