import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  accountGetQuery: t.Object({
    account_id: t.Optional(t.String()),
    email_address: t.Optional(t.String()),
  }),
  accountSettingsGetQuery: t.Object({ account_id: t.Optional(t.String()) }),
  accountSettingsUpdateQuery: t.Object({ account_id: t.Optional(t.String()) }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
