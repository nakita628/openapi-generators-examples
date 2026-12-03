import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ComicSeriesBaseResponseSchema, ComicSeriesFullResponseSchema } from '../components'

const t = initTRPC.create()

export const comicSeriesRouter = t.router({
  getComicSeries: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(ComicSeriesFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComicSeriesSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(ComicSeriesBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComicSeriesSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(ComicSeriesBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
