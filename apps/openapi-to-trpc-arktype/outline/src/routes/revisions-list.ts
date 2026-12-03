import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, RevisionSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const revisionsListRouter = t.router({
  postRevisionsList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'documentId?': type('string.uuid').describe('The document ID to retrieve revisions for'),
        }),
      ),
    )
    .output(type({ 'data?': type(RevisionSchema).array(), 'pagination?': PaginationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
