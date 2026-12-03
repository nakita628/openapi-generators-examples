import { initTRPC, TRPCError } from '@trpc/server'
import { RestoreServerRequestSchema, RestoreServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101RestoreServerRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101RestoreServer: t.procedure
    .input(RestoreServerRequestSchema)
    .output(RestoreServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
