import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCloudFormationStackRecordsRequestSchema,
  GetCloudFormationStackRecordsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetCloudFormationStackRecordsRouter = t.router({
  postXAmzTargetLightsail20161128GetCloudFormationStackRecords: t.procedure
    .input(GetCloudFormationStackRecordsRequestSchema)
    .output(GetCloudFormationStackRecordsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
