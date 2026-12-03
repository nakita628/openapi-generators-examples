import { t, type UnwrapSchema } from 'elysia'

export const BankAccountsModel = {
  ListBankAccountQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: '1' })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
  }),
  GetBankAccountParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UpdateBankAccountParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  DeleteBankAccountParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type BankAccountsModel = {
  [k in keyof typeof BankAccountsModel]: UnwrapSchema<(typeof BankAccountsModel)[k]>
}
