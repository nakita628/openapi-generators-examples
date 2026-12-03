import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyClusterRequestSchema, ModifyClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceModifyClusterRouter = t.router({
  postXAmzTargetBaldrApiServiceModifyCluster: t.procedure
    .input(ModifyClusterRequestSchema)
    .output(ModifyClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
