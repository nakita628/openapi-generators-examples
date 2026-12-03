import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  getBillingPaymentMethods: t.procedure.output(type(PaymentMethodSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
