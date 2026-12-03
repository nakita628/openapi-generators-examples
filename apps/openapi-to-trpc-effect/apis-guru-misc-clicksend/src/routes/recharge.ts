import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rechargeRouter = t.router({
  getRechargeCreditCard: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRechargeCreditCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bank_name: Schema.String.annotate({
            description: "Your bank's name that issued the credit card.",
          }),
          cvc: Schema.Number.annotate({ description: 'Your CVC digits.' }),
          expiry_month: Schema.Number.annotate({ description: 'Your credit card expiry month.' }),
          expiry_year: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Your credit card expiry year.' }),
          ),
          name: Schema.String.annotate({ description: 'Your name.' }),
          number: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Your credit card no.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              bank_name: 'Robotic Banking',
              cvc: '123',
              expiry_month: '05',
              expiry_year: '2016',
              name: 'Roland Robot',
              number: '5520000000000000',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRechargePackagesCountryCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRechargePurchasePackageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ package_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRechargeTransactions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRechargeTransactionsTransactionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
