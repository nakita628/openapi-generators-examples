import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetHealthlakeTagresourceModel } from './model'

export const xAmzTargetHealthlakeTagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=HealthLake.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetHealthlakeTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: ' Adds a user specifed key and value tag to a Data Store. ',
      operationId: 'TagResource',
    },
  })
