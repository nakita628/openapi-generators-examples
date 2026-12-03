import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MultiSearchCollectionParametersSchema,
  MultiSearchParametersSchema,
  MultiSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const multiSearchRouter = t.router({
  postMultiSearch: t.procedure
    .input(
      type({
        multiSearchParameters: MultiSearchParametersSchema,
        'union?': type('boolean').describe(
          'When true, merges the search results from each search query into a single ordered set of hits.',
        ),
        'remove_duplicates?': type('boolean').describe(
          'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
        ),
        searches: type(MultiSearchCollectionParametersSchema).array(),
      }),
    )
    .output(MultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
