import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConceptSchema } from '../components'

const t = initTRPC.create()

export const nameRouter = t.router({
  getNameConceptTypeSpecificConceptJson: t.procedure
    .input(
      type({
        'concept-type': "'nytd_geo' | 'nytd_per' | 'nytd_org' | 'nytd_des'",
        'specific-concept': 'string',
        'fields?':
          "'all' | 'pages' | 'ticker_symbol' | 'links' | 'taxonomy' | 'combinations' | 'geocodes' | 'article_list' | 'scope_notes' | 'search_api_query'",
        query: 'string',
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(ConceptSchema).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
