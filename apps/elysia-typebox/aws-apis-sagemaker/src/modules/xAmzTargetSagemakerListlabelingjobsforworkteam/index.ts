import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  JobReferenceCodeSchema,
  JobReferenceCodeContainsSchema,
  LabelCounterSchema,
  LabelCountersForWorkteamSchema,
  LabelingJobForWorkteamSummarySchema,
  LabelingJobForWorkteamSummaryListSchema,
  LabelingJobNameSchema,
  ListLabelingJobsForWorkteamRequestSchema,
  ListLabelingJobsForWorkteamResponseSchema,
  ListLabelingJobsForWorkteamSortByOptionsSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NumberOfHumanWorkersPerDataObjectSchema,
  ResourceNotFoundSchema,
  SortOrderSchema,
  TimestampSchema,
  WorkteamArnSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListlabelingjobsforworkteamModel } from './model'

export const xAmzTargetSagemakerListlabelingjobsforworkteam = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    JobReferenceCode: JobReferenceCodeSchema,
    JobReferenceCodeContains: JobReferenceCodeContainsSchema,
    LabelCounter: LabelCounterSchema,
    LabelCountersForWorkteam: LabelCountersForWorkteamSchema,
    LabelingJobForWorkteamSummary: LabelingJobForWorkteamSummarySchema,
    LabelingJobForWorkteamSummaryList: LabelingJobForWorkteamSummaryListSchema,
    LabelingJobName: LabelingJobNameSchema,
    ListLabelingJobsForWorkteamRequest: ListLabelingJobsForWorkteamRequestSchema,
    ListLabelingJobsForWorkteamResponse: ListLabelingJobsForWorkteamResponseSchema,
    ListLabelingJobsForWorkteamSortByOptions: ListLabelingJobsForWorkteamSortByOptionsSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    NumberOfHumanWorkersPerDataObject: NumberOfHumanWorkersPerDataObjectSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
    WorkteamArn: WorkteamArnSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListlabelingjobsforworkteamModel.ListLabelingJobsForWorkteamQuery,
    headers: XAmzTargetSagemakerListlabelingjobsforworkteamModel.ListLabelingJobsForWorkteamHeaders,
    body: 'ListLabelingJobsForWorkteamRequest',
    response: { 200: 'ListLabelingJobsForWorkteamResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Gets a list of labeling jobs assigned to a specified work team.',
      operationId: 'ListLabelingJobsForWorkteam',
    },
  })
