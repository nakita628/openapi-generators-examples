import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaypalUpdateOrderRequestSchema, PaypalUpdateOrderResponseSchema } from '../components'

const t = initTRPC.create()

export const paypalRouter = t.router({
  postPaypalUpdateOrder: t.procedure
    .input(Schema.toStandardSchemaV1(PaypalUpdateOrderRequestSchema))
    .output(Schema.toStandardSchemaV1(PaypalUpdateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
