import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CompanyBalancesSchema, MerchantBalanceSchema } from '../components'

const t = initTRPC.create()

export const balanceOverviewRouter = t.router({
  getBalanceOverviewCompaniesCompanyAccountCodeBalances: t.procedure
    .input(
      type({
        companyAccountCode: 'string',
        currency: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(CompanyBalancesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceOverviewMerchantsMerchantAccountCodeBalances: t.procedure
    .input(
      type({
        merchantAccountCode: 'string',
        currency: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(MerchantBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
