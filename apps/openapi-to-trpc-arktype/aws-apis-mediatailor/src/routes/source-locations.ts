import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSourceLocationsResponseSchema } from '../components'

const t = initTRPC.create()

export const sourceLocationsRouter = t.router({
  getSourceLocations: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListSourceLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
