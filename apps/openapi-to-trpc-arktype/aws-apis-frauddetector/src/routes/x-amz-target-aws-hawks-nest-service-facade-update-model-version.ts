import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateModelVersionRequestSchema, UpdateModelVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersion: t.procedure
    .input(UpdateModelVersionRequestSchema)
    .output(UpdateModelVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
