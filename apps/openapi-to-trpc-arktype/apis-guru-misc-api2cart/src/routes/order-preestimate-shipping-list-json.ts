import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModelResponseOrderPreestimateShippingListSchema,
  OrderPreestimateShippingListSchema,
} from '../components'

const t = initTRPC.create()

export const orderPreestimateShippingListJsonRouter = t.router({
  postOrderPreestimateShippingListJson: t.procedure
    .input(OrderPreestimateShippingListSchema)
    .output(ModelResponseOrderPreestimateShippingListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
