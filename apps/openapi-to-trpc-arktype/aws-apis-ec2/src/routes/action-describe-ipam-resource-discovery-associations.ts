import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIpamResourceDiscoveryAssociationsRouter = t.router({
  getActionDescribeIpamResourceDiscoveryAssociations: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'IpamResourceDiscoveryAssociationId?': type(type(StringSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribeIpamResourceDiscoveryAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIpamResourceDiscoveryAssociations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeIpamResourceDiscoveryAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
