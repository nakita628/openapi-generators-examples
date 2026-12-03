import { initTRPC, TRPCError } from '@trpc/server'
import { CreateModelRequestSchema, CreateModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateModel: t.procedure
    .input(CreateModelRequestSchema)
    .output(CreateModelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
