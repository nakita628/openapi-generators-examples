import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateModelVersionStatusRequestSchema,
  UpdateModelVersionStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatusRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatus: t.procedure
    .input(UpdateModelVersionStatusRequestSchema)
    .output(UpdateModelVersionStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
