import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteInterconnectRequestSchema, DeleteInterconnectResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteInterconnectRouter = t.router({
  postXAmzTargetOvertureServiceDeleteInterconnect: t.procedure
    .input(DeleteInterconnectRequestSchema)
    .output(DeleteInterconnectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
