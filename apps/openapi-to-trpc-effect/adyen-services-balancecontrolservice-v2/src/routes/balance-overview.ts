import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CompanyBalancesSchema, MerchantBalanceSchema } from '../components'

const t = initTRPC.create()

export const balanceOverviewRouter = t.router({
  getBalanceOverviewCompaniesCompanyAccountCodeBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyAccountCode: Schema.String,
          currency: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyBalancesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceOverviewMerchantsMerchantAccountCodeBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantAccountCode: Schema.String,
          currency: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MerchantBalanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
