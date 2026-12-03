import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SecurityGroupRuleUpdateSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySecurityGroupRulesRouter = t.router({
  getActionModifySecurityGroupRules: t.procedure
    .input(
      type({
        GroupId: 'string',
        SecurityGroupRule: type(type(SecurityGroupRuleUpdateSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'ModifySecurityGroupRules'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySecurityGroupRules: t.procedure
    .input(type({ Action: "'ModifySecurityGroupRules'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
