import { t, type UnwrapSchema } from 'elysia'

export const BankstatementsplusModel = {
  getBankStatementAccountingQuery: t.Object({
    BankAccountID: t.String({ format: 'uuid' }),
    FromDate: t.String({ example: '2020-07-01' }),
    ToDate: t.String({ example: '2021-06-30' }),
    SummaryOnly: t.Optional(t.Boolean()),
  }),
  getBankStatementAccountingHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type BankstatementsplusModel = {
  [k in keyof typeof BankstatementsplusModel]: UnwrapSchema<(typeof BankstatementsplusModel)[k]>
}
