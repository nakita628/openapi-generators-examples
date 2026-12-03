import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListInferenceRecommendationsJobStepsResponseSchema,
  RecommendationJobNameSchema,
  RecommendationJobStatusSchema,
  RecommendationStepTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListInferenceRecommendationsJobStepsRouter = t.router({
  postXAmzTargetSageMakerListInferenceRecommendationsJobSteps: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        JobName: type(RecommendationJobNameSchema).and(
          type('unknown').describe('The name for the Inference Recommender job.'),
        ),
        'Status?': type(RecommendationJobStatusSchema).and(
          type('unknown').describe(
            'A filter to return benchmarks of a specified status. If this field is left empty, then all benchmarks are returned.',
          ),
        ),
        'StepType?': type(RecommendationStepTypeSchema).and(
          type('unknown').describe(
            '<p>A filter to return details about the specified type of subtask.</p> <p> <code>BENCHMARK</code>: Evaluate the performance of your model on different instance types.</p>',
          ),
        ),
      }),
    )
    .output(ListInferenceRecommendationsJobStepsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
