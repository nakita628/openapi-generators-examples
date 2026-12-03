import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsViewedRouter = t.router({
  postDocumentsViewed: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          'sort?': type("'updatedAt' | 'createdAt'").describe(
            'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
          ),
          'direction?': "'ASC' | 'DESC'",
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
