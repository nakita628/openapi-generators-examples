import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrderListSchema, OrderSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Orders: t.procedure
    .input(
      type({
        'periodStart?': 'string',
        'periodEnd?': 'string',
        'domain?': 'string',
        'productGroupId?': 'number.integer',
        'paymentProfileId?': 'number.integer',
        'parentOrderId?': 'string',
        'offset?': 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'sort?':
          "'createdAt' | '-createdAt' | 'orderId' | '-orderId' | 'pricing.total' | '-pricing.total'",
      }),
    )
    .output(OrderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderId: t.procedure
    .input(type({ orderId: 'string' }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
