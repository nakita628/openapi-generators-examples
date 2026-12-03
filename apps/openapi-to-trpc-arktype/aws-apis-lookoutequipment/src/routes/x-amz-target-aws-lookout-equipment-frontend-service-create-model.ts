import { initTRPC, TRPCError } from '@trpc/server'
import { CreateModelRequestSchema, CreateModelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModel: t.procedure
    .input(CreateModelRequestSchema)
    .output(CreateModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
