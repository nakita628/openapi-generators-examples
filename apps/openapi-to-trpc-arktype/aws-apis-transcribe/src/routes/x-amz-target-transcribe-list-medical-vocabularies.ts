import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListMedicalVocabulariesResponseSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListMedicalVocabulariesRouter = t.router({
  postXAmzTargetTranscribeListMedicalVocabularies: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'StateEquals?': type(VocabularyStateSchema).and(
          type('unknown').describe(
            "Returns only custom medical vocabularies with the specified state. Custom vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
          ),
        ),
        'NameContains?': type(VocabularyNameSchema).and(
          type('unknown').describe(
            'Returns only the custom medical vocabularies that contain the specified string. The search is not case sensitive.',
          ),
        ),
      }),
    )
    .output(ListMedicalVocabulariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
