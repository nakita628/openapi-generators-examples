import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  adexchangebuyerAccountsListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerAccountsGetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  adexchangebuyerAccountsGetQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  adexchangebuyerAccountsUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  adexchangebuyerAccountsUpdateQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    confirmUnsafeAccountChange: t.Optional(t.Boolean()),
  }),
  adexchangebuyerAccountsPatchParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  adexchangebuyerAccountsPatchQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    confirmUnsafeAccountChange: t.Optional(t.Boolean()),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
