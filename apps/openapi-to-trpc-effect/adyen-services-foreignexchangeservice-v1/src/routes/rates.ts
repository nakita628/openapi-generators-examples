import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CalculateRateRequestSchema, CalculateRateResponseSchema } from '../components'

const t = initTRPC.create()

export const ratesRouter = t.router({
  postRatesCalculate: t.procedure
    .input(Schema.toStandardSchemaV1(CalculateRateRequestSchema))
    .output(Schema.toStandardSchemaV1(CalculateRateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
