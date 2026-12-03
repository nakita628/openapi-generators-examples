import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDataQualityResultRequestSchema,
  GetDataQualityResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataQualityResultRouter = t.router({
  postXAmzTargetAWSGlueGetDataQualityResult: t.procedure
    .input(GetDataQualityResultRequestSchema)
    .output(GetDataQualityResultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
