import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOpsItemEventsResponseSchema, OpsItemEventFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListOpsItemEventsRouter = t.router({
  postXAmzTargetAmazonSSMListOpsItemEvents: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(OpsItemEventFiltersSchema).and(
          type('unknown').describe(
            'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
          ),
        ),
      }),
    )
    .output(ListOpsItemEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
