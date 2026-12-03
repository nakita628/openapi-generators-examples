import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const paymentmethodRouter = t.router({
  getPaymentmethod: t.procedure.output(type(NetlicensingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentmethodPaymentMethodNumber: t.procedure
    .input(type({ paymentMethodNumber: 'string' }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentmethodPaymentMethodNumber: t.procedure
    .input(type({ paymentMethodNumber: 'string' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
