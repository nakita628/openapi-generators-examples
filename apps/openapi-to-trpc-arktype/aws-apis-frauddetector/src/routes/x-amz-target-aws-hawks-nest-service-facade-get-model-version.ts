import { initTRPC, TRPCError } from '@trpc/server'
import { GetModelVersionRequestSchema, GetModelVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetModelVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetModelVersion: t.procedure
    .input(GetModelVersionRequestSchema)
    .output(GetModelVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
