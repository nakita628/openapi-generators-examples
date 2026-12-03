import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
} from '../components'

const t = initTRPC.create()

export const OccupancyRouter = t.router({
  getOccupancyBikePointsIds: t.procedure
    .input(type({ ids: 'string[]' }))
    .output(type(TflApiPresentationEntitiesBikePointOccupancySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyCarPark: t.procedure
    .output(type(TflApiPresentationEntitiesCarParkOccupancySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyCarParkId: t.procedure
    .input(type({ id: 'string' }))
    .output(TflApiPresentationEntitiesCarParkOccupancySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyChargeConnector: t.procedure
    .output(type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyChargeConnectorIds: t.procedure
    .input(type({ ids: 'string[]' }))
    .output(type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
