import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTargetHealthRouter = t.router({
  getActionDescribeTargetHealth: t.procedure
    .input(
      type({
        TargetGroupArn: 'string',
        'Targets?': type(TargetDescriptionSchema).array(),
        Action: "'DescribeTargetHealth'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetHealth: t.procedure
    .input(type({ Action: "'DescribeTargetHealth'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
