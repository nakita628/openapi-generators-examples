import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIpamDiscoveredAccountsRouter = t.router({
  getActionGetIpamDiscoveredAccounts: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamResourceDiscoveryId: 'string',
        DiscoveryRegion: 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        Action: "'GetIpamDiscoveredAccounts'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIpamDiscoveredAccounts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetIpamDiscoveredAccounts'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
