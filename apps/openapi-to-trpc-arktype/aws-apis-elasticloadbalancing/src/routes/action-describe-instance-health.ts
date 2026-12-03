import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceHealthRouter = t.router({
  getActionDescribeInstanceHealth: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        'Instances?': type(InstanceSchema).array(),
        Action: "'DescribeInstanceHealth'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceHealth: t.procedure
    .input(type({ Action: "'DescribeInstanceHealth'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
