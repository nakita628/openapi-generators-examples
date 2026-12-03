import { t, type UnwrapSchema } from 'elysia'

export const BusinessCurrentAccountsModel = {
  getBusinessCurrentAccountsHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
  headBusinessCurrentAccountsHeaders: t.Object({
    'if-modified-since': t.Optional(t.String()),
    'if-none-match': t.Optional(t.String()),
  }),
} as const

export type BusinessCurrentAccountsModel = {
  [k in keyof typeof BusinessCurrentAccountsModel]: UnwrapSchema<
    (typeof BusinessCurrentAccountsModel)[k]
  >
}
