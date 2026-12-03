import { initTRPC, TRPCError } from '@trpc/server'
import { PaymentRequest3ds2Schema, PaymentResultSchema } from '../components'

const t = initTRPC.create()

export const authorise3ds2Router = t.router({
  postAuthorise3ds2: t.procedure
    .input(PaymentRequest3ds2Schema)
    .output(PaymentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
