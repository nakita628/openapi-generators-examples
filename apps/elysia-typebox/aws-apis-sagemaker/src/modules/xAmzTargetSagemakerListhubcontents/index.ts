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
  ListHubContentsRequestSchema,
  ListHubContentsResponseSchema,
  MaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListhubcontentsModel } from './model'

export const xAmzTargetSagemakerListhubcontents = new Elysia()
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
    ListHubContentsRequest: ListHubContentsRequestSchema,
    ListHubContentsResponse: ListHubContentsResponseSchema,
    MaxResults: MaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListHubContents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerListhubcontentsModel.ListHubContentsHeaders,
    body: 'ListHubContentsRequest',
    response: { 200: 'ListHubContentsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>List the contents of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      operationId: 'ListHubContents',
    },
  })
