import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, ViewSchema } from '../components'

const t = initTRPC.create()

export const viewsListRouter = t.router({
  postViewsList: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          documentId: type('string.uuid').describe('The document ID to retrieve views for'),
          'includeSuspended?': type('boolean').describe(
            'Whether to include views from suspended users',
          ),
        }),
      ),
    )
    .output(type({ 'data?': type(ViewSchema).array(), 'pagination?': PaginationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
