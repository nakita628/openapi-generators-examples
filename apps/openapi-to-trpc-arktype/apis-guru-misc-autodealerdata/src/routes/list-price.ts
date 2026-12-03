import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BasicModelStatsRespSchema } from '../components'

const t = initTRPC.create()

export const listPriceRouter = t.router({
  getListPrice: t.procedure
    .input(type({ jwt: 'string', brandName: 'string', 'regionName?': 'string' }))
    .output(BasicModelStatsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
