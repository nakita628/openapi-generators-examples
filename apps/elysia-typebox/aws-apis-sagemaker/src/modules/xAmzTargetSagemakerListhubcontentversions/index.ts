import { Elysia } from 'elysia'
import {
  DocumentSchemaVersionSchema,
  HubContentArnSchema,
  HubContentDescriptionSchema,
  HubContentDisplayNameSchema,
  HubContentInfoSchema,
  HubContentInfoListSchema,
  HubContentNameSchema,
  HubContentSearchKeywordListSchema,
  HubContentSortBySchema,
  HubContentStatusSchema,
  HubContentTypeSchema,
  HubContentVersionSchema,
  HubNameSchema,
  HubSearchKeywordSchema,
  ListHubContentVersionsRequestSchema,
  ListHubContentVersionsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListhubcontentversionsModel } from './model'

export const xAmzTargetSagemakerListhubcontentversions = new Elysia()
  .model({
    DocumentSchemaVersion: DocumentSchemaVersionSchema,
    HubContentArn: HubContentArnSchema,
    HubContentDescription: HubContentDescriptionSchema,
    HubContentDisplayName: HubContentDisplayNameSchema,
    HubContentInfo: HubContentInfoSchema,
    HubContentInfoList: HubContentInfoListSchema,
    HubContentName: HubContentNameSchema,
    HubContentSearchKeywordList: HubContentSearchKeywordListSchema,
    HubContentSortBy: HubContentSortBySchema,
    HubContentStatus: HubContentStatusSchema,
    HubContentType: HubContentTypeSchema,
    HubContentVersion: HubContentVersionSchema,
    HubName: HubNameSchema,
    HubSearchKeyword: HubSearchKeywordSchema,
    ListHubContentVersionsRequest: ListHubContentVersionsRequestSchema,
    ListHubContentVersionsResponse: ListHubContentVersionsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListHubContentVersions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerListhubcontentversionsModel.ListHubContentVersionsHeaders,
    body: 'ListHubContentVersionsRequest',
    response: { 200: 'ListHubContentVersionsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>List hub content versions.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      operationId: 'ListHubContentVersions',
    },
  })
