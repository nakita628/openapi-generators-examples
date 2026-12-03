import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocumentSchema,
  DocumentsDeletedFilterSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

const t = initTRPC.create()

export const documentsDeletedRouter = t.router({
  postDocumentsDeleted: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'filters?': type(DocumentsDeletedFilterSchema)
            .array()
            .describe(
              'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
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
