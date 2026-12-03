import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModelResponseOrderPreestimateShippingListSchema,
  OrderPreestimateShippingListSchema,
} from '../components'

const t = initTRPC.create()

export const orderPreestimateShippingListJsonRouter = t.router({
  postOrderPreestimateShippingListJson: t.procedure
    .input(Schema.toStandardSchemaV1(OrderPreestimateShippingListSchema))
    .output(Schema.toStandardSchemaV1(ModelResponseOrderPreestimateShippingListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
