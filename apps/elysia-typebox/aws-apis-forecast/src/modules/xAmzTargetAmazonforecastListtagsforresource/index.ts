import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidInputExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListtagsforresourceModel } from './model'

export const xAmzTargetAmazonforecastListtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags for an Amazon Forecast resource.',
      operationId: 'ListTagsForResource',
    },
  })
