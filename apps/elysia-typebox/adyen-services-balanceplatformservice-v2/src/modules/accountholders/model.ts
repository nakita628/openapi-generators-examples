import { t, type UnwrapSchema } from 'elysia'

export const AccountholdersModel = {
  getAccountHoldersIdParams: t.Object({ id: t.String() }),
  patchAccountHoldersIdParams: t.Object({ id: t.String() }),
  getAccountHoldersIdBalanceAccountsParams: t.Object({ id: t.String() }),
  getAccountHoldersIdBalanceAccountsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getAccountHoldersIdTaxFormsParams: t.Object({ id: t.String() }),
  getAccountHoldersIdTaxFormsQuery: t.Object({
    formType: t.UnionEnum(['US1099k', 'US1099nec'], { default: undefined }),
    year: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    legalEntityId: t.Optional(t.String()),
  }),
  getAccountHoldersIdTransactionRulesParams: t.Object({ id: t.String() }),
  getAccountHoldersIdTaxFormSummaryParams: t.Object({ id: t.String() }),
  getAccountHoldersIdTaxFormSummaryQuery: t.Object({ formType: t.String() }),
} as const

export type AccountholdersModel = {
  [k in keyof typeof AccountholdersModel]: UnwrapSchema<(typeof AccountholdersModel)[k]>
}
