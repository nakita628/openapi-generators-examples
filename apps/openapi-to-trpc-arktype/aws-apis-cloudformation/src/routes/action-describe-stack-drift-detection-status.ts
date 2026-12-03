import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeStackDriftDetectionStatusRouter = t.router({
  getActionDescribeStackDriftDetectionStatus: t.procedure
    .input(
      type({
        StackDriftDetectionId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        Action: "'DescribeStackDriftDetectionStatus'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackDriftDetectionStatus: t.procedure
    .input(type({ Action: "'DescribeStackDriftDetectionStatus'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
