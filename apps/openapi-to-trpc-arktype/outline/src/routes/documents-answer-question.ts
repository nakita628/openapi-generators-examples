import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema, SearchResultSchema } from '../components'

const t = initTRPC.create()

export const documentsAnswerQuestionRouter = t.router({
  postDocumentsAnswerQuestion: t.procedure
    .input(
      type({
        'query?': 'string',
        'userId?': type('string.uuid').describe(
          'Any documents that have not been edited by the user identifier will be filtered out',
        ),
        'collectionId?': type('string.uuid').describe('A collection to search within'),
        'documentId?': type('string.uuid').describe('A document to search within'),
        'statusFilter?': type("'draft' | 'archived' | 'published'").describe(
          'Any documents that are not in the specified status will be filtered out',
        ),
        'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Any documents that have not been updated within the specified period will be filtered out',
        ),
      }),
    )
    .output(
      type({
        'documents?': type(DocumentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'search?': SearchResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
