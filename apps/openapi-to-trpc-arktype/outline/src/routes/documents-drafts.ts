import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const documentsDraftsRouter = t.router({
  postDocumentsDrafts: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'collectionId?': type('string.uuid').describe('A collection to search within'),
          'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
            'Any documents that have not been updated within the specified period will be filtered out',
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
