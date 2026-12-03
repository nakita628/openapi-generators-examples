import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteLoadBalancerRouter = t.router({
  getActionDeleteLoadBalancer: t.procedure
    .input(
      type({ LoadBalancerName: 'string', Action: "'DeleteLoadBalancer'", Version: "'2012-06-01'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLoadBalancer: t.procedure
    .input(type({ Action: "'DeleteLoadBalancer'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
