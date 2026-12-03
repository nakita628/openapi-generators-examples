import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDetectorVersionRequestSchema,
  UpdateDetectorVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersion: t.procedure
    .input(UpdateDetectorVersionRequestSchema)
    .output(UpdateDetectorVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
