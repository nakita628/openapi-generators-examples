import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetExchangeRateRequestSchema, GetExchangeRateSchema } from '../components'

const t = initTRPC.create()

export const getExchangeRateRouter = t.router({
  postGetExchangeRate: t.procedure
    .input(Schema.toStandardSchemaV1(GetExchangeRateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetExchangeRateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
