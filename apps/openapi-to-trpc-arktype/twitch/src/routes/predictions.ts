import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatePredictionBodySchema,
  CreatePredictionResponseSchema,
  EndPredictionBodySchema,
  EndPredictionResponseSchema,
  GetPredictionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const predictionsRouter = t.router({
  getPredictions: t.procedure
    .input(
      type({ broadcaster_id: 'string', 'id?': 'string[]', 'first?': 'string', 'after?': 'string' }),
    )
    .output(GetPredictionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredictions: t.procedure
    .input(CreatePredictionBodySchema)
    .output(CreatePredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPredictions: t.procedure
    .input(EndPredictionBodySchema)
    .output(EndPredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
