import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  getAccountResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
