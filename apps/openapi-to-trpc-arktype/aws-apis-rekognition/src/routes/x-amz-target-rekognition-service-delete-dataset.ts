import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDatasetRequestSchema, DeleteDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteDatasetRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteDataset: t.procedure
    .input(DeleteDatasetRequestSchema)
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
