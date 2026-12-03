import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentFilterSchema, DocumentSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsSearchRouter = t.router({
  postDocumentsSearch: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          'query?': 'string',
          'filters?': type(DocumentFilterSchema)
            .array()
            .describe(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            ),
          'userId?': type('string.uuid').describe(
            'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
          ),
          'collectionId?': type('string.uuid').describe(
            'A collection to search within. Deprecated – prefer the `filters` parameter.',
          ),
          'documentId?': type('string.uuid').describe(
            'A document to search within. Deprecated – prefer the `filters` parameter.',
          ),
          'statusFilter?': type("'draft' | 'archived' | 'published'")
            .array()
            .describe(
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            ),
          'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
            'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
          ),
          'shareId?': type('string').describe(
            'Filter results to the collection or document referenced by the shareId',
          ),
          'snippetMinWords?': type('number').describe(
            'Minimum number of words to show in search result snippets',
          ),
          'snippetMaxWords?': type('number').describe(
            'Maximum number of words to show in search result snippets',
          ),
          'sort?': type("'relevance' | 'createdAt' | 'updatedAt' | 'title'").describe(
            'Specifies the attributes by which search results will be sorted',
          ),
          'direction?': type("'ASC' | 'DESC'").describe(
            'Specifies the sort order with respect to sort field',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(
          type({
            'context?': type('string').describe(
              'A short snippet of context from the document that includes the search query.',
            ),
            'ranking?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The ranking used to order search results based on relevance.'),
            'document?': DocumentSchema,
          }),
        ).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
