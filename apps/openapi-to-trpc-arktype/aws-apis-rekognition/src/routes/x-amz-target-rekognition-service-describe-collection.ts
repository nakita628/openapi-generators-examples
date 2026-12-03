import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeCollectionRequestSchema, DescribeCollectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDescribeCollectionRouter = t.router({
  postXAmzTargetRekognitionServiceDescribeCollection: t.procedure
    .input(DescribeCollectionRequestSchema)
    .output(DescribeCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
