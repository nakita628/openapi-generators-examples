import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TflApiPresentationEntitiesPlaceSchema } from '../components'

const t = initTRPC.create()

export const BikePointRouter = t.router({
  getBikePoint: t.procedure
    .output(type(TflApiPresentationEntitiesPlaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBikePointSearch: t.procedure
    .input(type({ query: 'string' }))
    .output(type(TflApiPresentationEntitiesPlaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBikePointId: t.procedure
    .input(type({ id: 'string' }))
    .output(TflApiPresentationEntitiesPlaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
