import { initTRPC, TRPCError } from '@trpc/server'
import {
  EnableProactiveEngagementRequestSchema,
  EnableProactiveEngagementResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616EnableProactiveEngagementRouter = t.router({
  postXAmzTargetAWSShield20160616EnableProactiveEngagement: t.procedure
    .input(EnableProactiveEngagementRequestSchema)
    .output(EnableProactiveEngagementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
