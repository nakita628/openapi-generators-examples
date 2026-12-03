import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeysSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastUntagresourceModel } from './model'

export const xAmzTargetAmazonforecastUntagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified tags from a resource.',
      operationId: 'UntagResource',
    },
  })
