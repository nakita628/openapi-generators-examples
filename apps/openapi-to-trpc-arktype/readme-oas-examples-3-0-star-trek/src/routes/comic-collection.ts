import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ComicCollectionBaseResponseSchema, ComicCollectionFullResponseSchema } from '../components'

const t = initTRPC.create()

export const comicCollectionRouter = t.router({
  getComicCollection: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(ComicCollectionFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComicCollectionSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(ComicCollectionBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComicCollectionSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(ComicCollectionBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
