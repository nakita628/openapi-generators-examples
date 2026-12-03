import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const notificatorRouter = t.router({
  postNotificatorSellerIdChangenotificationSkuIdInventory: t.procedure
    .input(
      type({ accountName: 'string', environment: 'string', sellerId: 'string', skuId: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificatorSellerIdChangenotificationSkuIdPrice: t.procedure
    .input(
      type({ accountName: 'string', environment: 'string', sellerId: 'string', skuId: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
