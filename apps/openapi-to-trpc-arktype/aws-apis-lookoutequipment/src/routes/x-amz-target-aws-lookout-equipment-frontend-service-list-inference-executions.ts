import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InferenceExecutionStatusSchema,
  InferenceSchedulerIdentifierSchema,
  ListInferenceExecutionsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
          type('unknown').describe(
            'The name of the inference scheduler for the inference execution listed. ',
          ),
        ),
        'DataStartTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'The time reference in the inferenced dataset after which Amazon Lookout for Equipment started the inference execution. ',
          ),
        ),
        'DataEndTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'The time reference in the inferenced dataset before which Amazon Lookout for Equipment stopped the inference execution. ',
          ),
        ),
        'Status?': type(InferenceExecutionStatusSchema).and(
          type('unknown').describe('The status of the inference execution. '),
        ),
      }),
    )
    .output(ListInferenceExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
