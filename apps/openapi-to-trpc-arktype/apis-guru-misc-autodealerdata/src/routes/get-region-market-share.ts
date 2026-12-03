import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const getRegionMarketShareRouter = t.router({
  getGetRegionMarketShare: t.procedure
    .input(type({ jwt: 'string', 'regionName?': 'string' }))
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
