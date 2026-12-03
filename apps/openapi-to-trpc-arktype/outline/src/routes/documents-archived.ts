import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const documentsArchivedRouter = t.router({
  postDocumentsArchived: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'collectionId?': type('string.uuid').describe(
            'Optionally filter to a specific collection',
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
