import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstancesHealthAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstancesHealthRouter = t.router({
  getActionDescribeInstancesHealth: t.procedure
    .input(
      type({
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'EnvironmentId?': 'string',
        'AttributeNames?': type(InstancesHealthAttributeSchema).array(),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Action: "'DescribeInstancesHealth'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstancesHealth: t.procedure
    .input(type({ Action: "'DescribeInstancesHealth'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
