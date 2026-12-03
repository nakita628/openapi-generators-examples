import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const pricingRouter = t.router({
  getPricingCountryCurrencyCurrency: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, currency: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
