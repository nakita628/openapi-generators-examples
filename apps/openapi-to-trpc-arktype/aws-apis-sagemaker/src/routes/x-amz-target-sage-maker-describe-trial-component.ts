import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTrialComponentRequestSchema,
  DescribeTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeTrialComponentRouter = t.router({
  postXAmzTargetSageMakerDescribeTrialComponent: t.procedure
    .input(DescribeTrialComponentRequestSchema)
    .output(DescribeTrialComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
