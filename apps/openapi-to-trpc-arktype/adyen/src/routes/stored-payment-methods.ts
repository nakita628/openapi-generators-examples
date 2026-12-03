import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListStoredPaymentMethodsResponseSchema,
  StoredPaymentMethodRequestSchema,
  StoredPaymentMethodResourceSchema,
} from '../components'

const t = initTRPC.create()

export const storedPaymentMethodsRouter = t.router({
  getStoredPaymentMethods: t.procedure
    .input(type({ 'shopperReference?': 'string', 'merchantAccount?': 'string' }))
    .output(ListStoredPaymentMethodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoredPaymentMethods: t.procedure
    .input(StoredPaymentMethodRequestSchema)
    .output(StoredPaymentMethodResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoredPaymentMethodsStoredPaymentMethodId: t.procedure
    .input(
      type({
        storedPaymentMethodId: 'string',
        shopperReference: 'string',
        merchantAccount: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
