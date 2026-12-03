import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MagazineSeriesBaseResponseSchema, MagazineSeriesFullResponseSchema } from '../components'

const t = initTRPC.create()

export const magazineSeriesRouter = t.router({
  getMagazineSeries: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(MagazineSeriesFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMagazineSeriesSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(MagazineSeriesBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMagazineSeriesSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(MagazineSeriesBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
