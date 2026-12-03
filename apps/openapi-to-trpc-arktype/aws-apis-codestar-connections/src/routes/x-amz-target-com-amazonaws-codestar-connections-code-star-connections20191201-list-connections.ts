import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HostArnSchema, ListConnectionsOutputSchema, ProviderTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnections:
      t.procedure
        .input(
          type({
            'MaxResults?': 'string',
            'NextToken?': 'string',
            'ProviderTypeFilter?': type(ProviderTypeSchema).and(
              type('unknown').describe(
                'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
              ),
            ),
            'HostArnFilter?': type(HostArnSchema).and(
              type('unknown').describe(
                'Filters the list of connections to those associated with a specified host.',
              ),
            ),
          }),
        )
        .output(ListConnectionsOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
