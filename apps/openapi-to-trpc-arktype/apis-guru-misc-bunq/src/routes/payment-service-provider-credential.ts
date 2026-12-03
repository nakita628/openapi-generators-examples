import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  PaymentServiceProviderCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const paymentServiceProviderCredentialRouter = t.router({
  postPaymentServiceProviderCredential: t.procedure
    .input(PaymentServiceProviderCredentialSchema)
    .output(PaymentServiceProviderCredentialCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentServiceProviderCredentialItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(PaymentServiceProviderCredentialReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
