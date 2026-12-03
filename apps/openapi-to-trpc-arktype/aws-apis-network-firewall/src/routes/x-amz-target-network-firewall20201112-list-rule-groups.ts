import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListRuleGroupsResponseSchema,
  ResourceManagedStatusSchema,
  ResourceManagedTypeSchema,
  RuleGroupTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListRuleGroupsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListRuleGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Scope?': type(ResourceManagedStatusSchema).and(
          type('unknown').describe(
            'The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.',
          ),
        ),
        'ManagedType?': type(ResourceManagedTypeSchema).and(
          type('unknown').describe(
            'Indicates the general category of the Amazon Web Services managed rule group.',
          ),
        ),
        'Type?': type(RuleGroupTypeSchema).and(
          type('unknown').describe(
            'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.',
          ),
        ),
      }),
    )
    .output(ListRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
