import { Elysia } from 'elysia'
import {
  BlockedReasonSchema,
  CreationTimeSchema,
  FeatureGroupArnSchema,
  FeatureGroupMaxResultsSchema,
  FeatureGroupNameSchema,
  FeatureGroupNameContainsSchema,
  FeatureGroupSortBySchema,
  FeatureGroupSortOrderSchema,
  FeatureGroupStatusSchema,
  FeatureGroupSummariesSchema,
  FeatureGroupSummarySchema,
  ListFeatureGroupsRequestSchema,
  ListFeatureGroupsResponseSchema,
  NextTokenSchema,
  OfflineStoreStatusSchema,
  OfflineStoreStatusValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListfeaturegroupsModel } from './model'

export const xAmzTargetSagemakerListfeaturegroups = new Elysia()
  .model({
    BlockedReason: BlockedReasonSchema,
    CreationTime: CreationTimeSchema,
    FeatureGroupArn: FeatureGroupArnSchema,
    FeatureGroupMaxResults: FeatureGroupMaxResultsSchema,
    FeatureGroupName: FeatureGroupNameSchema,
    FeatureGroupNameContains: FeatureGroupNameContainsSchema,
    FeatureGroupSortBy: FeatureGroupSortBySchema,
    FeatureGroupSortOrder: FeatureGroupSortOrderSchema,
    FeatureGroupStatus: FeatureGroupStatusSchema,
    FeatureGroupSummaries: FeatureGroupSummariesSchema,
    FeatureGroupSummary: FeatureGroupSummarySchema,
    ListFeatureGroupsRequest: ListFeatureGroupsRequestSchema,
    ListFeatureGroupsResponse: ListFeatureGroupsResponseSchema,
    NextToken: NextTokenSchema,
    OfflineStoreStatus: OfflineStoreStatusSchema,
    OfflineStoreStatusValue: OfflineStoreStatusValueSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListFeatureGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListfeaturegroupsModel.ListFeatureGroupsQuery,
    headers: XAmzTargetSagemakerListfeaturegroupsModel.ListFeatureGroupsHeaders,
    body: 'ListFeatureGroupsRequest',
    response: { 200: 'ListFeatureGroupsResponse' },
    detail: {
      tags: [],
      description: 'List <code>FeatureGroup</code>s based on given filter and order.',
      operationId: 'ListFeatureGroups',
    },
  })
