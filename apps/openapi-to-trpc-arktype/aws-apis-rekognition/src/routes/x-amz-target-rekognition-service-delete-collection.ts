import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCollectionRequestSchema, DeleteCollectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteCollectionRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteCollection: t.procedure
    .input(DeleteCollectionRequestSchema)
    .output(DeleteCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
