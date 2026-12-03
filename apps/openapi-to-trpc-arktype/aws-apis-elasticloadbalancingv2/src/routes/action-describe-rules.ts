import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RuleArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeRulesRouter = t.router({
  getActionDescribeRules: t.procedure
    .input(
      type({
        'ListenerArn?': 'string',
        'RuleArns?': type(RuleArnSchema).array(),
        'Marker?': 'string',
        'PageSize?': 'number.integer >= 1 & number.integer <= 400',
        Action: "'DescribeRules'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeRules: t.procedure
    .input(type({ Action: "'DescribeRules'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
