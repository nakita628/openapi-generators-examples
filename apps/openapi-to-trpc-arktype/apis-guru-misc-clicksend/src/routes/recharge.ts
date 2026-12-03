import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rechargeRouter = t.router({
  getRechargeCreditCard: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRechargeCreditCard: t.procedure
    .input(
      type({
        bank_name: type('string').describe("Your bank's name that issued the credit card."),
        cvc: type('number').describe('Your CVC digits.'),
        expiry_month: type('number').describe('Your credit card expiry month.'),
        'expiry_year?': type('number').describe('Your credit card expiry year.'),
        name: type('string').describe('Your name.'),
        'number?': type('number').describe('Your credit card no.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRechargePackagesCountryCountry: t.procedure.input(type({ country: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRechargePurchasePackageId: t.procedure.input(type({ package_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRechargeTransactions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRechargeTransactionsTransactionId: t.procedure
    .input(type({ transaction_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
