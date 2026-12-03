import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InferenceSchedulerIdentifierSchema,
  ListInferenceEventsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEvents: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
          type('unknown').describe(
            'The name of the inference scheduler for the inference events listed. ',
          ),
        ),
        IntervalStartTime: type(TimestampSchema).and(
          type('unknown').describe(
            ' Lookout for Equipment will return all the inference events with an end time equal to or greater than the start time given.',
          ),
        ),
        IntervalEndTime: type(TimestampSchema).and(
          type('unknown').describe(
            'Returns all the inference events with an end start time equal to or greater than less than the end time given',
          ),
        ),
      }),
    )
    .output(ListInferenceEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
