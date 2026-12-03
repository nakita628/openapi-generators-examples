import { initTRPC, TRPCError } from '@trpc/server'
import { PaymentRequest3dSchema, PaymentResultSchema } from '../components'

const t = initTRPC.create()

export const authorise3dRouter = t.router({
  postAuthorise3d: t.procedure
    .input(PaymentRequest3dSchema)
    .output(PaymentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
