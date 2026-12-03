import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeICD10CMInferenceJobRequestSchema,
  DescribeICD10CMInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJob: t.procedure
    .input(DescribeICD10CMInferenceJobRequestSchema)
    .output(DescribeICD10CMInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
