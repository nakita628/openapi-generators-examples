import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceListtagsforresourceModel } from './model'

export const xAmzTargetStarlingdoveserviceListtagsforresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Limit: LimitSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetStarlingdoveserviceListtagsforresourceModel.ListTagsForResourceQuery,
      headers: XAmzTargetStarlingdoveserviceListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
        482: 'InvalidLimitException',
        483: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description: 'List the tags for Config resource.',
        operationId: 'ListTagsForResource',
      },
    },
  )
