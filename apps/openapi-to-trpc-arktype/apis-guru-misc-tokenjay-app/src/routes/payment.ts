import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreatePaymentRequestSchema } from '../components'

const t = initTRPC.create()

export const paymentRouter = t.router({
  postPaymentAddrequest: t.procedure.input(CreatePaymentRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentStateRequestId: t.procedure.input(type({ requestId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
