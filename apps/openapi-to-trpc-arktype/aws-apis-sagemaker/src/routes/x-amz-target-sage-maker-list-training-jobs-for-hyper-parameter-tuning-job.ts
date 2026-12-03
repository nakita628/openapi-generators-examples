import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HyperParameterTuningJobNameSchema,
  ListTrainingJobsForHyperParameterTuningJobResponseSchema,
  SortOrderSchema,
  TrainingJobSortByOptionsSchema,
  TrainingJobStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobRouter = t.router({
  postXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJob: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        HyperParameterTuningJobName: type(HyperParameterTuningJobNameSchema).and(
          type('unknown').describe(
            'The name of the tuning job whose training jobs you want to list.',
          ),
        ),
        'StatusEquals?': type(TrainingJobStatusSchema).and(
          type('unknown').describe(
            'A filter that returns only training jobs with the specified status.',
          ),
        ),
        'SortBy?': type(TrainingJobSortByOptionsSchema).and(
          type('unknown').describe(
            '<p>The field to sort results by. The default is <code>Name</code>.</p> <p>If the value of this field is <code>FinalObjectiveMetricValue</code>, any training jobs that did not return an objective metric are not listed.</p>',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order for results. The default is <code>Ascending</code>.',
          ),
        ),
      }),
    )
    .output(ListTrainingJobsForHyperParameterTuningJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
