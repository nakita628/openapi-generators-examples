import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SavepriceRequestSchema } from '../components'

const t = initTRPC.create()

export const priceSheetRouter = t.router({
  postPriceSheet: t.procedure
    .input(type({ an: 'string', body: type(SavepriceRequestSchema).array().describe('') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetAllPagePageSize: t.procedure
    .input(type({ an: 'string', page: 'string', pageSize: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPriceSheetContext: t.procedure
    .input(
      type({
        an: 'string',
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        itemId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        salesChannel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sellerId: 'string',
        validFrom: 'string',
        validTo: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetSkuId: t.procedure.input(type({ an: 'string', skuId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePriceSheetSkuId: t.procedure.input(type({ an: 'string', skuId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPriceSheetSkuIdTradePolicy: t.procedure
    .input(type({ an: 'string', skuId: 'string', tradePolicy: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
