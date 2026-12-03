import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListDistributionConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListDistributionConfigurationsRouter = t.router({
  postListDistributionConfigurations: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('You can filter on <code>name</code> to streamline results.'),
      }),
    )
    .output(ListDistributionConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
