import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const pqRouter = t.router({
  postPqTableSearch: t.procedure
    .input(
      type({
        table: 'string',
        query: type({
          percolate: type({}).describe('Object representing the document to percolate'),
          '+': 'delete',
        }),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
