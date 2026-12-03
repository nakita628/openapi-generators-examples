import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeHyperParameterTuningJobRequestSchema,
  DescribeHyperParameterTuningJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeHyperParameterTuningJobRouter = t.router({
  postXAmzTargetSageMakerDescribeHyperParameterTuningJob: t.procedure
    .input(DescribeHyperParameterTuningJobRequestSchema)
    .output(DescribeHyperParameterTuningJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
