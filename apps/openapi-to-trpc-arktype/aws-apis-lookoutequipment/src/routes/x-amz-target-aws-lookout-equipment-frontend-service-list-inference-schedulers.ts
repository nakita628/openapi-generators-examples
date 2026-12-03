import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InferenceSchedulerIdentifierSchema,
  InferenceSchedulerStatusSchema,
  ListInferenceSchedulersResponseSchema,
  ModelNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'InferenceSchedulerNameBeginsWith?': type(InferenceSchedulerIdentifierSchema).and(
          type('unknown').describe(
            'The beginning of the name of the inference schedulers to be listed. ',
          ),
        ),
        'ModelName?': type(ModelNameSchema).and(
          type('unknown').describe(
            'The name of the ML model used by the inference scheduler to be listed. ',
          ),
        ),
        'Status?': type(InferenceSchedulerStatusSchema).and(
          type('unknown').describe(
            'Specifies the current status of the inference schedulers to list.',
          ),
        ),
      }),
    )
    .output(ListInferenceSchedulersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
