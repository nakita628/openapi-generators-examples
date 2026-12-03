import { Elysia } from 'elysia'
import {
  CreationTimeSchema,
  FailureReasonSchema,
  InferenceRecommendationsJobSchema,
  InferenceRecommendationsJobsSchema,
  LastModifiedTimeSchema,
  ListInferenceRecommendationsJobsRequestSchema,
  ListInferenceRecommendationsJobsResponseSchema,
  ListInferenceRecommendationsJobsSortBySchema,
  MaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  RecommendationJobArnSchema,
  RecommendationJobDescriptionSchema,
  RecommendationJobNameSchema,
  RecommendationJobStatusSchema,
  RecommendationJobTypeSchema,
  RoleArnSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListinferencerecommendationsjobsModel } from './model'

export const xAmzTargetSagemakerListinferencerecommendationsjobs = new Elysia()
  .model({
    CreationTime: CreationTimeSchema,
    FailureReason: FailureReasonSchema,
    InferenceRecommendationsJob: InferenceRecommendationsJobSchema,
    InferenceRecommendationsJobs: InferenceRecommendationsJobsSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    ListInferenceRecommendationsJobsRequest: ListInferenceRecommendationsJobsRequestSchema,
    ListInferenceRecommendationsJobsResponse: ListInferenceRecommendationsJobsResponseSchema,
    ListInferenceRecommendationsJobsSortBy: ListInferenceRecommendationsJobsSortBySchema,
    MaxResults: MaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    RecommendationJobArn: RecommendationJobArnSchema,
    RecommendationJobDescription: RecommendationJobDescriptionSchema,
    RecommendationJobName: RecommendationJobNameSchema,
    RecommendationJobStatus: RecommendationJobStatusSchema,
    RecommendationJobType: RecommendationJobTypeSchema,
    RoleArn: RoleArnSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSagemakerListinferencerecommendationsjobsModel.ListInferenceRecommendationsJobsQuery,
      headers:
        XAmzTargetSagemakerListinferencerecommendationsjobsModel.ListInferenceRecommendationsJobsHeaders,
      body: 'ListInferenceRecommendationsJobsRequest',
      response: { 200: 'ListInferenceRecommendationsJobsResponse' },
      detail: {
        tags: [],
        description: 'Lists recommendation jobs that satisfy various filters.',
        operationId: 'ListInferenceRecommendationsJobs',
      },
    },
  )
