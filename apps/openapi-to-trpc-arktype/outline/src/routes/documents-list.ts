import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocumentFilterSchema,
  DocumentSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

const t = initTRPC.create()

export const documentsListRouter = t.router({
  postDocumentsList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'filters?': type(DocumentFilterSchema)
            .array()
            .describe(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
            ),
          'collectionId?': type('string.uuid').describe(
            'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
          ),
          'userId?': type('string.uuid').describe(
            'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
          ),
          'backlinkDocumentId?': 'string.uuid',
          'parentDocumentId?': type('string.uuid').describe(
            'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
          ),
          'statusFilter?': type("'draft' | 'archived' | 'published'")
            .array()
            .describe(
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(DocumentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
