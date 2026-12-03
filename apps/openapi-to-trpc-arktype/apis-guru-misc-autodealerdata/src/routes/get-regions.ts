import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RegionRespSchema } from '../components'

const t = initTRPC.create()

export const getRegionsRouter = t.router({
  getGetRegions: t.procedure
    .input(type({ jwt: 'string' }))
    .output(RegionRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
