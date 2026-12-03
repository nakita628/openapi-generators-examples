import { Elysia } from 'elysia'
import {
  CloudTrailARNInvalidExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  InvalidTokenExceptionSchema,
  InvalidTrailNameExceptionSchema,
  ListTagsRequestSchema,
  ListTagsResponseSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceIdListSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTagSchema,
  ResourceTagListSchema,
  ResourceTypeNotSupportedExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsListSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListtagsModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Listtags = new Elysia()
  .model({
    CloudTrailARNInvalidException: CloudTrailARNInvalidExceptionSchema,
    EventDataStoreNotFoundException: EventDataStoreNotFoundExceptionSchema,
    InactiveEventDataStoreException: InactiveEventDataStoreExceptionSchema,
    InvalidTokenException: InvalidTokenExceptionSchema,
    InvalidTrailNameException: InvalidTrailNameExceptionSchema,
    ListTagsRequest: ListTagsRequestSchema,
    ListTagsResponse: ListTagsResponseSchema,
    NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceIdList: ResourceIdListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceTag: ResourceTagSchema,
    ResourceTagList: ResourceTagListSchema,
    ResourceTypeNotSupportedException: ResourceTypeNotSupportedExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    TagsList: TagsListSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTags',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListtagsModel.ListTagsQuery,
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListtagsModel.ListTagsHeaders,
      body: 'ListTagsRequest',
      response: {
        200: 'ListTagsResponse',
        480: 'ResourceNotFoundException',
        481: 'CloudTrailARNInvalidException',
        482: 'ResourceTypeNotSupportedException',
        483: 'InvalidTrailNameException',
        484: 'InactiveEventDataStoreException',
        485: 'EventDataStoreNotFoundException',
        486: 'UnsupportedOperationException',
        487: 'OperationNotPermittedException',
        488: 'InvalidTokenException',
        489: 'NoManagementAccountSLRExistsException',
      },
      detail: {
        tags: [],
        description:
          'Lists the tags for the trail, event data store, or channel in the current region.',
        operationId: 'ListTags',
      },
    },
  )
