import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagResourceResultSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TagresourceModel } from './model'

export const tagresource = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagResourceResult: TagResourceResultSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/tagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TagresourceModel.TagResourceHeaders,
    body: TagresourceModel.TagResourceBody,
    response: {
      200: 'TagResourceResult',
      480: 'ResourceNotFoundException',
      481: 'LimitExceededException',
      482: 'ValidationException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Associates a set of provided tags with a notification rule.',
      operationId: 'TagResource',
    },
  })
