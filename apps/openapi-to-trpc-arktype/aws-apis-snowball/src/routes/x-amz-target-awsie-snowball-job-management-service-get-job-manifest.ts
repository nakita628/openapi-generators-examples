import { initTRPC, TRPCError } from '@trpc/server'
import { GetJobManifestRequestSchema, GetJobManifestResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceGetJobManifestRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceGetJobManifest: t.procedure
    .input(GetJobManifestRequestSchema)
    .output(GetJobManifestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
