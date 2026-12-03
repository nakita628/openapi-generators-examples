import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDatasetRequestSchema, CreateDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDataset: t.procedure
    .input(CreateDatasetRequestSchema)
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
