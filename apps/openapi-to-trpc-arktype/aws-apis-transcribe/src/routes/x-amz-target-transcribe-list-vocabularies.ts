import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListVocabulariesResponseSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListVocabulariesRouter = t.router({
  postXAmzTargetTranscribeListVocabularies: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'StateEquals?': type(VocabularyStateSchema).and(
          type('unknown').describe(
            "Returns only custom vocabularies with the specified state. Vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
          ),
        ),
        'NameContains?': type(VocabularyNameSchema).and(
          type('unknown').describe(
            'Returns only the custom vocabularies that contain the specified string. The search is not case sensitive.',
          ),
        ),
      }),
    )
    .output(ListVocabulariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
