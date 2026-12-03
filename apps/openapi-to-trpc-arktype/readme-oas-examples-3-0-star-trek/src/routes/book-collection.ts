import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BookCollectionBaseResponseSchema, BookCollectionFullResponseSchema } from '../components'

const t = initTRPC.create()

export const bookCollectionRouter = t.router({
  getBookCollection: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(BookCollectionFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookCollectionSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(BookCollectionBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookCollectionSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(BookCollectionBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
