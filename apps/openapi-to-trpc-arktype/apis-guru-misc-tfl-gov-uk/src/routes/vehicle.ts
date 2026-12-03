import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

const t = initTRPC.create()

export const VehicleRouter = t.router({
  getVehicleIdsArrivals: t.procedure
    .input(type({ ids: 'string[]' }))
    .output(type(TflApiPresentationEntitiesPredictionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
