import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDetectorVersionStatusRequestSchema,
  UpdateDetectorVersionStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatusRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatus: t.procedure
    .input(UpdateDetectorVersionStatusRequestSchema)
    .output(UpdateDetectorVersionStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
