import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const openaiRouter = t.router({
  getOpenaiDetails: t.procedure
    .input(type({ ids: 'string' }))
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpenaiSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'price_min?': 'number',
        'price_max?': 'number',
        'similar_to_id?': 'string',
        'num_results?': 'string',
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
