import { Elysia } from 'elysia'
import {
  ListTagsForResourceResultSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListtagsforresourceModel } from './model'

export const listtagsforresource = new Elysia()
  .model({
    ListTagsForResourceResult: ListTagsForResourceResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/listTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: ListtagsforresourceModel.ListTagsForResourceBody,
    response: {
      200: 'ListTagsForResourceResult',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of the tags associated with a notification rule.',
      operationId: 'ListTagsForResource',
    },
  })
