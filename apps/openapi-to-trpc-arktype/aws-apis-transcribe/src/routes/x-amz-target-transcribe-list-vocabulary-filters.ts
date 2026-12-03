import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListVocabularyFiltersResponseSchema, VocabularyFilterNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListVocabularyFiltersRouter = t.router({
  postXAmzTargetTranscribeListVocabularyFilters: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'NameContains?': type(VocabularyFilterNameSchema).and(
          type('unknown').describe(
            'Returns only the custom vocabulary filters that contain the specified string. The search is not case sensitive.',
          ),
        ),
      }),
    )
    .output(ListVocabularyFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
