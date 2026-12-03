import { Elysia } from 'elysia'
import {
  HubArnSchema,
  HubDescriptionSchema,
  HubDisplayNameSchema,
  HubInfoSchema,
  HubInfoListSchema,
  HubNameSchema,
  HubSearchKeywordSchema,
  HubSearchKeywordListSchema,
  HubSortBySchema,
  HubStatusSchema,
  ListHubsRequestSchema,
  ListHubsResponseSchema,
  MaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListhubsModel } from './model'

export const xAmzTargetSagemakerListhubs = new Elysia()
  .model({
    HubArn: HubArnSchema,
    HubDescription: HubDescriptionSchema,
    HubDisplayName: HubDisplayNameSchema,
    HubInfo: HubInfoSchema,
    HubInfoList: HubInfoListSchema,
    HubName: HubNameSchema,
    HubSearchKeyword: HubSearchKeywordSchema,
    HubSearchKeywordList: HubSearchKeywordListSchema,
    HubSortBy: HubSortBySchema,
    HubStatus: HubStatusSchema,
    ListHubsRequest: ListHubsRequestSchema,
    ListHubsResponse: ListHubsResponseSchema,
    MaxResults: MaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListHubs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerListhubsModel.ListHubsHeaders,
    body: 'ListHubsRequest',
    response: { 200: 'ListHubsResponse' },
    detail: {
      tags: [],
      description:
        '<p>List all existing hubs.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      operationId: 'ListHubs',
    },
  })
