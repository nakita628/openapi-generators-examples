import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  getAccountByIdParams: t.Object({ id: t.String() }),
  optionsAccountByIdParams: t.Object({ id: t.String() }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
