import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BucketRespSchema } from '../components'

const t = initTRPC.create()

export const salePriceHistogramRouter = t.router({
  getSalePriceHistogram: t.procedure
    .input(
      type({ jwt: 'string', modelName: 'string', brandName: 'string', 'regionName?': 'string' }),
    )
    .output(BucketRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
