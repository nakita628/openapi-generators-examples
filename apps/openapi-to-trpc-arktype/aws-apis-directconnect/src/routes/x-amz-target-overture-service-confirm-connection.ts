import { initTRPC, TRPCError } from '@trpc/server'
import { ConfirmConnectionRequestSchema, ConfirmConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmConnectionRouter = t.router({
  postXAmzTargetOvertureServiceConfirmConnection: t.procedure
    .input(ConfirmConnectionRequestSchema)
    .output(ConfirmConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
