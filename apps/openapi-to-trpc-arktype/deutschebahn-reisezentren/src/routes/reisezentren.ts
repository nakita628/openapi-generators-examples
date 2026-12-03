import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TravelCenterListSchema, TravelCenterSchema } from '../components'

const t = initTRPC.create()

export const reisezentrenRouter = t.router({
  getReisezentren: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(TravelCenterListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenLocLatLon: t.procedure
    .input(
      type({
        lat: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        lon: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    )
    .output(TravelCenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenLocLatLonDist: t.procedure
    .input(
      type({
        lat: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        lon: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        dist: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    )
    .output(TravelCenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
