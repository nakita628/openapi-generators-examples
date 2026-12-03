import { initTRPC, TRPCError } from '@trpc/server'
import { CreateServerRequestSchema, CreateServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101CreateServerRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101CreateServer: t.procedure
    .input(CreateServerRequestSchema)
    .output(CreateServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
