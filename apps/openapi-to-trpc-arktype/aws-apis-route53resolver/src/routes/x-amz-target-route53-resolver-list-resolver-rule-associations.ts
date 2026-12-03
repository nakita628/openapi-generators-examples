import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FiltersSchema, ListResolverRuleAssociationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverRuleAssociationsRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverRuleAssociations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FiltersSchema).and(
          type('unknown').describe(
            '<p>An optional specification to return a subset of Resolver rules, such as Resolver rules that are associated with the same VPC ID.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRuleAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
          ),
        ),
      }),
    )
    .output(ListResolverRuleAssociationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
