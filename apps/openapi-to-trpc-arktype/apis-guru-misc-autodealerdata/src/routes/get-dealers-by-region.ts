import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DealershipDataPaginatedRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersByRegionRouter = t.router({
  getGetDealersByRegion: t.procedure
    .input(type({ jwt: 'string', 'regionName?': 'string', 'page?': 'number.integer' }))
    .output(DealershipDataPaginatedRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
