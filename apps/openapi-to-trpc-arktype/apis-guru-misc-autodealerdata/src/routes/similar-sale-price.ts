import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SimilarSalePriceRespSchema } from '../components'

const t = initTRPC.create()

export const similarSalePriceRouter = t.router({
  getSimilarSalePrice: t.procedure
    .input(
      type({
        jwt: 'string',
        vin: 'string',
        'regionName?': 'string',
        'daysBack?': 'number.integer',
        'sameYear?': 'boolean',
      }),
    )
    .output(SimilarSalePriceRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
