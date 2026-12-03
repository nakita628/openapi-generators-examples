import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RuleSchema } from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesRuleId: t.procedure
    .input(type({ 'rule-id': 'string' }))
    .output(type({ rule: RuleSchema.describe('Resource object representing rule') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
