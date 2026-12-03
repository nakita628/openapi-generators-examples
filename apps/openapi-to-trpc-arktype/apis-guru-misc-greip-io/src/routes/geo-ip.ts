import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const GeoIPRouter = t.router({
  getGeoIP: t.procedure
    .input(type({ key: 'string', 'params?': 'string', 'lang?': 'string', 'format?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
