import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  mirrorAccountsInsertParams: t.Object({
    userToken: t.String(),
    accountType: t.String(),
    accountName: t.String(),
  }),
  mirrorAccountsInsertQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
