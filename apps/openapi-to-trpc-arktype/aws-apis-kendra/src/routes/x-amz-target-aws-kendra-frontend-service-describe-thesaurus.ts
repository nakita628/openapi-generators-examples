import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeThesaurusRequestSchema, DescribeThesaurusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeThesaurusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeThesaurus: t.procedure
    .input(DescribeThesaurusRequestSchema)
    .output(DescribeThesaurusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
