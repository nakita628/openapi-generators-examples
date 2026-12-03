import { initTRPC, TRPCError } from '@trpc/server'
import { InitializeClusterRequestSchema, InitializeClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceInitializeClusterRouter = t.router({
  postXAmzTargetBaldrApiServiceInitializeCluster: t.procedure
    .input(InitializeClusterRequestSchema)
    .output(InitializeClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
