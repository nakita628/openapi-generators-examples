import { initTRPC, TRPCError } from '@trpc/server'
import { CalculateRateRequestSchema, CalculateRateResponseSchema } from '../components'

const t = initTRPC.create()

export const ratesRouter = t.router({
  postRatesCalculate: t.procedure
    .input(CalculateRateRequestSchema)
    .output(CalculateRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
