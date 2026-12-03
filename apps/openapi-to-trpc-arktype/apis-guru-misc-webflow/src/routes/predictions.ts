import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  PostPredictionsSchema,
  PredictionSchema,
  PredictionsSchema,
} from '../components'

const t = initTRPC.create()

export const predictionsRouter = t.router({
  getPredictions: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'string',
        'sortBy?': 'string',
        'order?': 'string',
      }),
    )
    .output(PredictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPredictions: t.procedure
    .input(PostPredictionsSchema)
    .output(PredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPredictions: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
