import { initTRPC, TRPCError } from '@trpc/server'
import { StopImageBuilderRequestSchema, StopImageBuilderResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceStopImageBuilderRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceStopImageBuilder: t.procedure
    .input(StopImageBuilderRequestSchema)
    .output(StopImageBuilderResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
