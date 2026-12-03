import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnvironmentHealthAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEnvironmentHealthRouter = t.router({
  getActionDescribeEnvironmentHealth: t.procedure
    .input(
      type({
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'EnvironmentId?': 'string',
        'AttributeNames?': type(EnvironmentHealthAttributeSchema).array(),
        Action: "'DescribeEnvironmentHealth'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentHealth: t.procedure
    .input(type({ Action: "'DescribeEnvironmentHealth'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
