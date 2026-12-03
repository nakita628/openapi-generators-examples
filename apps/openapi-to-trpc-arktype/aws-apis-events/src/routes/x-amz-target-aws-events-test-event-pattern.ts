import { initTRPC, TRPCError } from '@trpc/server'
import { TestEventPatternRequestSchema, TestEventPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsTestEventPatternRouter = t.router({
  postXAmzTargetAWSEventsTestEventPattern: t.procedure
    .input(TestEventPatternRequestSchema)
    .output(TestEventPatternResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
