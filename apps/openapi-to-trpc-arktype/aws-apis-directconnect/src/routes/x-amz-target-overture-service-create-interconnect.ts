import { initTRPC, TRPCError } from '@trpc/server'
import { CreateInterconnectRequestSchema, InterconnectSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateInterconnectRouter = t.router({
  postXAmzTargetOvertureServiceCreateInterconnect: t.procedure
    .input(CreateInterconnectRequestSchema)
    .output(InterconnectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
