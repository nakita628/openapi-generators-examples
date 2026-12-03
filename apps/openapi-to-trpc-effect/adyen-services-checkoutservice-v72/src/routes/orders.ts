import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelOrderRequestSchema,
  CancelOrderResponseSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  postOrders: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersCancel: t.procedure
    .input(Schema.toStandardSchemaV1(CancelOrderRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
