import { initTRPC, TRPCError } from '@trpc/server'
import { GetSoftwareUpdatesRequestSchema, GetSoftwareUpdatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdates: t.procedure
    .input(GetSoftwareUpdatesRequestSchema)
    .output(GetSoftwareUpdatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
