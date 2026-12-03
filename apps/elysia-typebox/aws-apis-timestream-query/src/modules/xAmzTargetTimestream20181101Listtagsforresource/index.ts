import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InvalidEndpointExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  MaxTagsForResourceResultSchema,
  NextTagsForResourceResultsTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101ListtagsforresourceModel } from './model'

export const xAmzTargetTimestream20181101Listtagsforresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MaxTagsForResourceResult: MaxTagsForResourceResultSchema,
    NextTagsForResourceResultsToken: NextTagsForResourceResultsTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetTimestream20181101ListtagsforresourceModel.ListTagsForResourceQuery,
      headers: XAmzTargetTimestream20181101ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'ResourceNotFoundException',
        481: 'ThrottlingException',
        482: 'ValidationException',
        483: 'InvalidEndpointException',
      },
      detail: {
        tags: [],
        description: 'List all tags on a Timestream query resource.',
        operationId: 'ListTagsForResource',
      },
    },
  )
