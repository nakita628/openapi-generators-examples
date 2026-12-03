import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TagresourceModel } from './model'

export const tagresource = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TagresourceModel.TagResourceHeaders,
    body: TagresourceModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'ServiceQuotaExceededException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Adds the specified tags to the specified resource.',
      operationId: 'TagResource',
    },
  })
