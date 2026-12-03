import { initTRPC, TRPCError } from '@trpc/server'
import {
  StandalonePaymentCancelRequestSchema,
  StandalonePaymentCancelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const cancelsRouter = t.router({
  postCancels: t.procedure
    .input(StandalonePaymentCancelRequestSchema)
    .output(StandalonePaymentCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
