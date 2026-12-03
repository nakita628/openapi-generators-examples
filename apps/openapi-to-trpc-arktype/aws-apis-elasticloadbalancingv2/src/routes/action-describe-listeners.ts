import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListenerArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeListenersRouter = t.router({
  getActionDescribeListeners: t.procedure
    .input(
      type({
        'LoadBalancerArn?': 'string',
        'ListenerArns?': type(ListenerArnSchema).array(),
        'Marker?': 'string',
        'PageSize?': 'number.integer >= 1 & number.integer <= 400',
        Action: "'DescribeListeners'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeListeners: t.procedure
    .input(type({ 'Marker?': 'string', Action: "'DescribeListeners'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
