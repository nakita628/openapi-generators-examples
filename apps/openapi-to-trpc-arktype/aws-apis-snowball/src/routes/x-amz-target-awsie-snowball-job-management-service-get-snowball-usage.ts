import { initTRPC, TRPCError } from '@trpc/server'
import { GetSnowballUsageRequestSchema, GetSnowballUsageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsage: t.procedure
    .input(GetSnowballUsageRequestSchema)
    .output(GetSnowballUsageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
