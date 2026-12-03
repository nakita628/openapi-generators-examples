import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAssessmentTemplatesRequestSchema,
  DescribeAssessmentTemplatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeAssessmentTemplatesRouter = t.router({
  postXAmzTargetInspectorServiceDescribeAssessmentTemplates: t.procedure
    .input(DescribeAssessmentTemplatesRequestSchema)
    .output(DescribeAssessmentTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
