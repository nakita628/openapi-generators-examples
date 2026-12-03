import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionSchema, RuleConditionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyRuleRouter = t.router({
  getActionModifyRule: t.procedure
    .input(
      type({
        RuleArn: 'string',
        'Conditions?': type(RuleConditionSchema).array(),
        'Actions?': type(ActionSchema).array(),
        Action: "'ModifyRule'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyRule: t.procedure
    .input(type({ Action: "'ModifyRule'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
