import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputMarketIndexSchema, OutputMarketIndexSchema } from '../components'

const t = initTRPC.create()

export const MarketIndexRouter = t.router({
  postMarketIndex: t.procedure
    .input(Schema.toStandardSchemaV1(InputMarketIndexSchema))
    .output(Schema.toStandardSchemaV1(OutputMarketIndexSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
