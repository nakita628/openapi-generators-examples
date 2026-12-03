import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ListTagsForResourceResultSchema,
  RequestTimeoutExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagResourceResultSchema,
  TagValueSchema,
  TagsMapSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceResult: ListTagsForResourceResultSchema,
    RequestTimeoutException: RequestTimeoutExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagResourceResult: TagResourceResultSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'RequestTimeoutException',
      483: 'ResourceNotFoundException',
      484: 'ServiceUnavailableException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description: " The ListTagsForResource API allows you to return a resource's tags. ",
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: 'TagResourceResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'RequestTimeoutException',
      483: 'ResourceNotFoundException',
      484: 'ServiceUnavailableException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' The TagResource API allows you to add tags to an ARN-able resource. Resource includes workbook, table, screen and screen-automation. ',
      operationId: 'TagResource',
    },
  })
