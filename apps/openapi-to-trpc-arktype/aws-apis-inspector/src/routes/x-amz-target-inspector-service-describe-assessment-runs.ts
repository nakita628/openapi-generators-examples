import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAssessmentRunsRequestSchema,
  DescribeAssessmentRunsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeAssessmentRunsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeAssessmentRuns: t.procedure
    .input(DescribeAssessmentRunsRequestSchema)
    .output(DescribeAssessmentRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
