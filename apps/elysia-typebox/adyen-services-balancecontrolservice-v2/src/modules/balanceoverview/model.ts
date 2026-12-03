import { t, type UnwrapSchema } from 'elysia'

export const BalanceoverviewModel = {
  getBalanceOverviewCompaniesCompanyAccountCodeBalancesParams: t.Object({
    companyAccountCode: t.String(),
  }),
  getBalanceOverviewCompaniesCompanyAccountCodeBalancesQuery: t.Object({
    currency: t.String({ minLength: 1 }),
  }),
  getBalanceOverviewMerchantsMerchantAccountCodeBalancesParams: t.Object({
    merchantAccountCode: t.String(),
  }),
  getBalanceOverviewMerchantsMerchantAccountCodeBalancesQuery: t.Object({
    currency: t.String({ minLength: 1 }),
  }),
} as const

export type BalanceoverviewModel = {
  [k in keyof typeof BalanceoverviewModel]: UnwrapSchema<(typeof BalanceoverviewModel)[k]>
}
