import { Elysia } from 'elysia'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ThrottledExceptionSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { TagresourceModel } from './model'

export const tagresource = new Elysia()
  .model({
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ThrottledException: ThrottledExceptionSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TagresourceModel.TagResourceHeaders,
    body: TagresourceModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
      482: 'ResourceNotFoundException',
      483: 'TooManyTagsException',
    },
    detail: {
      tags: [],
      description: 'Applies tags to an existing Amazon Web Services X-Ray group or sampling rule.',
      operationId: 'TagResource',
    },
  })
