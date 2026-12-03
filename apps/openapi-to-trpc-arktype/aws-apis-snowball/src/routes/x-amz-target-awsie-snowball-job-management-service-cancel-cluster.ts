import { initTRPC, TRPCError } from '@trpc/server'
import { CancelClusterRequestSchema, CancelClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCancelClusterRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCancelCluster: t.procedure
    .input(CancelClusterRequestSchema)
    .output(CancelClusterResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
