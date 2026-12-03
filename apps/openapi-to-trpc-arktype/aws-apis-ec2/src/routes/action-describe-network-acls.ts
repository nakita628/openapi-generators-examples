import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, NetworkAclIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkAclsRouter = t.router({
  getActionDescribeNetworkAcls: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'NetworkAclId?': type(type(NetworkAclIdSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        Action: "'DescribeNetworkAcls'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkAcls: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeNetworkAcls'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
