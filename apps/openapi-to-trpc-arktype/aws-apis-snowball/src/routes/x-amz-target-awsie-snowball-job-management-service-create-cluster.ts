import { initTRPC, TRPCError } from '@trpc/server'
import { CreateClusterRequestSchema, CreateClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateClusterRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateCluster: t.procedure
    .input(CreateClusterRequestSchema)
    .output(CreateClusterResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
