import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListSimulationJobBatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const listSimulationJobBatchesRouter = t.router({
  postListSimulationJobBatches: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(type(FilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe('Optional filters to limit results.'),
      }),
    )
    .output(ListSimulationJobBatchesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
