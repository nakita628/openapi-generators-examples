import { Elysia } from 'elysia'
import {
  HyperParameterTuningJobArnSchema,
  HyperParameterTuningJobNameSchema,
  HyperParameterTuningJobSortByOptionsSchema,
  HyperParameterTuningJobStatusSchema,
  HyperParameterTuningJobStrategyTypeSchema,
  HyperParameterTuningJobSummariesSchema,
  HyperParameterTuningJobSummarySchema,
  HyperParameterTuningMaxRuntimeInSecondsSchema,
  ListHyperParameterTuningJobsRequestSchema,
  ListHyperParameterTuningJobsResponseSchema,
  MaxNumberOfTrainingJobsSchema,
  MaxParallelTrainingJobsSchema,
  MaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  ObjectiveStatusCounterSchema,
  ObjectiveStatusCountersSchema,
  ResourceLimitsSchema,
  SortOrderSchema,
  TimestampSchema,
  TrainingJobStatusCounterSchema,
  TrainingJobStatusCountersSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListhyperparametertuningjobsModel } from './model'

export const xAmzTargetSagemakerListhyperparametertuningjobs = new Elysia()
  .model({
    HyperParameterTuningJobArn: HyperParameterTuningJobArnSchema,
    HyperParameterTuningJobName: HyperParameterTuningJobNameSchema,
    HyperParameterTuningJobSortByOptions: HyperParameterTuningJobSortByOptionsSchema,
    HyperParameterTuningJobStatus: HyperParameterTuningJobStatusSchema,
    HyperParameterTuningJobStrategyType: HyperParameterTuningJobStrategyTypeSchema,
    HyperParameterTuningJobSummaries: HyperParameterTuningJobSummariesSchema,
    HyperParameterTuningJobSummary: HyperParameterTuningJobSummarySchema,
    HyperParameterTuningMaxRuntimeInSeconds: HyperParameterTuningMaxRuntimeInSecondsSchema,
    ListHyperParameterTuningJobsRequest: ListHyperParameterTuningJobsRequestSchema,
    ListHyperParameterTuningJobsResponse: ListHyperParameterTuningJobsResponseSchema,
    MaxNumberOfTrainingJobs: MaxNumberOfTrainingJobsSchema,
    MaxParallelTrainingJobs: MaxParallelTrainingJobsSchema,
    MaxResults: MaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    ObjectiveStatusCounter: ObjectiveStatusCounterSchema,
    ObjectiveStatusCounters: ObjectiveStatusCountersSchema,
    ResourceLimits: ResourceLimitsSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
    TrainingJobStatusCounter: TrainingJobStatusCounterSchema,
    TrainingJobStatusCounters: TrainingJobStatusCountersSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListhyperparametertuningjobsModel.ListHyperParameterTuningJobsQuery,
    headers:
      XAmzTargetSagemakerListhyperparametertuningjobsModel.ListHyperParameterTuningJobsHeaders,
    body: 'ListHyperParameterTuningJobsRequest',
    response: { 200: 'ListHyperParameterTuningJobsResponse' },
    detail: {
      tags: [],
      description:
        'Gets a list of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTuningJobSummary.html">HyperParameterTuningJobSummary</a> objects that describe the hyperparameter tuning jobs launched in your account.',
      operationId: 'ListHyperParameterTuningJobs',
    },
  })
