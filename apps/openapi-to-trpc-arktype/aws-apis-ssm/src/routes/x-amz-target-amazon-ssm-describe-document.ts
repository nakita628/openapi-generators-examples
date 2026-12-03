import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDocumentRequestSchema, DescribeDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeDocumentRouter = t.router({
  postXAmzTargetAmazonSSMDescribeDocument: t.procedure
    .input(DescribeDocumentRequestSchema)
    .output(DescribeDocumentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
