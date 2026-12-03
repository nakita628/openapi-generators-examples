import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeTargetGroupAttributesRouter = t.router({
  getActionDescribeTargetGroupAttributes: t.procedure
    .input(
      type({
        TargetGroupArn: 'string',
        Action: "'DescribeTargetGroupAttributes'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetGroupAttributes: t.procedure
    .input(type({ Action: "'DescribeTargetGroupAttributes'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
