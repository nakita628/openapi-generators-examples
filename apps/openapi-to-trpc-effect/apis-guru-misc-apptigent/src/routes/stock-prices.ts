import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputStockPricesSchema, OutputStockPriceSchema } from '../components'

const t = initTRPC.create()

export const StockPricesRouter = t.router({
  postStockPrices: t.procedure
    .input(Schema.toStandardSchemaV1(InputStockPricesSchema))
    .output(Schema.toStandardSchemaV1(OutputStockPriceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
