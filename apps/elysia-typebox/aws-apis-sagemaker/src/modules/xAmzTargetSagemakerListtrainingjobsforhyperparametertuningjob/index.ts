import { Elysia } from 'elysia'
import {
  FailureReasonSchema,
  FinalHyperParameterTuningJobObjectiveMetricSchema,
  HyperParameterTrainingJobDefinitionNameSchema,
  HyperParameterTrainingJobSummariesSchema,
  HyperParameterTrainingJobSummarySchema,
  HyperParameterTuningJobNameSchema,
  HyperParameterTuningJobObjectiveTypeSchema,
  HyperParameterValueSchema,
  HyperParametersSchema,
  ListTrainingJobsForHyperParameterTuningJobRequestSchema,
  ListTrainingJobsForHyperParameterTuningJobResponseSchema,
  MaxResultsSchema,
  MetricNameSchema,
  MetricValueSchema,
  NextTokenSchema,
  ObjectiveStatusSchema,
  ResourceNotFoundSchema,
  SortOrderSchema,
  TimestampSchema,
  TrainingJobArnSchema,
  TrainingJobNameSchema,
  TrainingJobSortByOptionsSchema,
  TrainingJobStatusSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListtrainingjobsforhyperparametertuningjobModel } from './model'

export const xAmzTargetSagemakerListtrainingjobsforhyperparametertuningjob = new Elysia()
  .model({
    FailureReason: FailureReasonSchema,
    FinalHyperParameterTuningJobObjectiveMetric: FinalHyperParameterTuningJobObjectiveMetricSchema,
    HyperParameterTrainingJobDefinitionName: HyperParameterTrainingJobDefinitionNameSchema,
    HyperParameterTrainingJobSummaries: HyperParameterTrainingJobSummariesSchema,
    HyperParameterTrainingJobSummary: HyperParameterTrainingJobSummarySchema,
    HyperParameterTuningJobName: HyperParameterTuningJobNameSchema,
    HyperParameterTuningJobObjectiveType: HyperParameterTuningJobObjectiveTypeSchema,
    HyperParameterValue: HyperParameterValueSchema,
    HyperParameters: HyperParametersSchema,
    ListTrainingJobsForHyperParameterTuningJobRequest:
      ListTrainingJobsForHyperParameterTuningJobRequestSchema,
    ListTrainingJobsForHyperParameterTuningJobResponse:
      ListTrainingJobsForHyperParameterTuningJobResponseSchema,
    MaxResults: MaxResultsSchema,
    MetricName: MetricNameSchema,
    MetricValue: MetricValueSchema,
    NextToken: NextTokenSchema,
    ObjectiveStatus: ObjectiveStatusSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
    TrainingJobArn: TrainingJobArnSchema,
    TrainingJobName: TrainingJobNameSchema,
    TrainingJobSortByOptions: TrainingJobSortByOptionsSchema,
    TrainingJobStatus: TrainingJobStatusSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSagemakerListtrainingjobsforhyperparametertuningjobModel.ListTrainingJobsForHyperParameterTuningJobQuery,
      headers:
        XAmzTargetSagemakerListtrainingjobsforhyperparametertuningjobModel.ListTrainingJobsForHyperParameterTuningJobHeaders,
      body: 'ListTrainingJobsForHyperParameterTuningJobRequest',
      response: {
        200: 'ListTrainingJobsForHyperParameterTuningJobResponse',
        480: 'ResourceNotFound',
      },
      detail: {
        tags: [],
        description:
          'Gets a list of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_TrainingJobSummary.html">TrainingJobSummary</a> objects that describe the training jobs that a hyperparameter tuning job launched.',
        operationId: 'ListTrainingJobsForHyperParameterTuningJob',
      },
    },
  )
