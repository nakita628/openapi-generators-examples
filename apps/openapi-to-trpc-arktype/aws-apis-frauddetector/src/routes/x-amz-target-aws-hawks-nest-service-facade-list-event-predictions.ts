import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterConditionSchema,
  ListEventPredictionsResultSchema,
  PredictionTimeRangeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeListEventPredictionsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeListEventPredictions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'eventId?': type(FilterConditionSchema).and(type('unknown').describe(' The event ID. ')),
        'eventType?': type(FilterConditionSchema).and(
          type('unknown').describe(' The event type associated with the detector. '),
        ),
        'detectorId?': type(FilterConditionSchema).and(
          type('unknown').describe(' The detector ID. '),
        ),
        'detectorVersionId?': type(FilterConditionSchema).and(
          type('unknown').describe(' The detector version ID. '),
        ),
        'predictionTimeRange?': type(PredictionTimeRangeSchema).and(
          type('unknown').describe(' The time period for when the predictions were generated. '),
        ),
      }),
    )
    .output(ListEventPredictionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
