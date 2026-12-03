import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeScalingProcessTypesRouter = t.router({
  getActionDescribeScalingProcessTypes: t.procedure
    .input(type({ Action: "'DescribeScalingProcessTypes'", Version: "'2011-01-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScalingProcessTypes: t.procedure
    .input(type({ Action: "'DescribeScalingProcessTypes'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
