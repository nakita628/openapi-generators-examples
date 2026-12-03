import { t, type UnwrapSchema } from 'elysia'

export const PersonalCurrentAccountsModel = {
  getPersonalCurrentAccountsHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
  headPersonalCurrentAccountsHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
} as const

export type PersonalCurrentAccountsModel = {
  [k in keyof typeof PersonalCurrentAccountsModel]: UnwrapSchema<
    (typeof PersonalCurrentAccountsModel)[k]
  >
}
