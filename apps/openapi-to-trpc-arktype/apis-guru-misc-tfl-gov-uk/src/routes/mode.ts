import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
} from '../components'

const t = initTRPC.create()

export const ModeRouter = t.router({
  getModeActiveServiceTypes: t.procedure
    .output(type(TflApiPresentationEntitiesActiveServiceTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModeModeArrivals: t.procedure
    .input(
      type({
        mode: 'string',
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(TflApiPresentationEntitiesPredictionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
