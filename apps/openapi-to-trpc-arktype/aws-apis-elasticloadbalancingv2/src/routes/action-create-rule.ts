import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionSchema, RuleConditionSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateRuleRouter = t.router({
  getActionCreateRule: t.procedure
    .input(
      type({
        ListenerArn: 'string',
        Conditions: type(RuleConditionSchema).array(),
        Priority: 'number.integer >= 1 & number.integer <= 50000',
        Actions: type(ActionSchema).array(),
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        Action: "'CreateRule'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateRule: t.procedure
    .input(type({ Action: "'CreateRule'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
