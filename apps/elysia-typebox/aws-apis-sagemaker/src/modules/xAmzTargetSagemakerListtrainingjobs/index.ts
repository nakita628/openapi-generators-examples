import { Elysia } from 'elysia'
import {
  ListTrainingJobsRequestSchema,
  ListTrainingJobsResponseSchema,
  MaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  ResourceRetainedBillableTimeInSecondsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
  TrainingJobArnSchema,
  TrainingJobNameSchema,
  TrainingJobStatusSchema,
  TrainingJobSummariesSchema,
  TrainingJobSummarySchema,
  WarmPoolResourceStatusSchema,
  WarmPoolStatusSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListtrainingjobsModel } from './model'

export const xAmzTargetSagemakerListtrainingjobs = new Elysia()
  .model({
    ListTrainingJobsRequest: ListTrainingJobsRequestSchema,
    ListTrainingJobsResponse: ListTrainingJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    ResourceRetainedBillableTimeInSeconds: ResourceRetainedBillableTimeInSecondsSchema,
    SortBy: SortBySchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
    TrainingJobArn: TrainingJobArnSchema,
    TrainingJobName: TrainingJobNameSchema,
    TrainingJobStatus: TrainingJobStatusSchema,
    TrainingJobSummaries: TrainingJobSummariesSchema,
    TrainingJobSummary: TrainingJobSummarySchema,
    WarmPoolResourceStatus: WarmPoolResourceStatusSchema,
    WarmPoolStatus: WarmPoolStatusSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListTrainingJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListtrainingjobsModel.ListTrainingJobsQuery,
    headers: XAmzTargetSagemakerListtrainingjobsModel.ListTrainingJobsHeaders,
    body: 'ListTrainingJobsRequest',
    response: { 200: 'ListTrainingJobsResponse' },
    detail: {
      tags: [],
      description:
        '<p>Lists training jobs.</p> <note> <p>When <code>StatusEquals</code> and <code>MaxResults</code> are set at the same time, the <code>MaxResults</code> number of training jobs are first retrieved ignoring the <code>StatusEquals</code> parameter and then they are filtered by the <code>StatusEquals</code> parameter, which is returned as a response.</p> <p>For example, if <code>ListTrainingJobs</code> is invoked with the following parameters:</p> <p> <code>{ ... MaxResults: 100, StatusEquals: InProgress ... }</code> </p> <p>First, 100 trainings jobs with any status, including those other than <code>InProgress</code>, are selected (sorted according to the creation time, from the most current to the oldest). Next, those with a status of <code>InProgress</code> are returned.</p> <p>You can quickly test the API using the following Amazon Web Services CLI code.</p> <p> <code>aws sagemaker list-training-jobs --max-results 100 --status-equals InProgress</code> </p> </note>',
      operationId: 'ListTrainingJobs',
    },
  })
