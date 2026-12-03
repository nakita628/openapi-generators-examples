import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeInferenceSchedulerRequestSchema,
  DescribeInferenceSchedulerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerRouter =
  t.router({
    postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceScheduler: t.procedure
      .input(DescribeInferenceSchedulerRequestSchema)
      .output(DescribeInferenceSchedulerResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
