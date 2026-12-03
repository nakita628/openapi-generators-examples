import { Elysia, t } from 'elysia'
import {
  InvalidParameterValueExceptionSchema,
  ListTagsResponseSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TagValueSchema,
  TagsSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { _20170331Model } from './model'

export const _20170331 = new Elysia()
  .model({
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ListTagsResponse: ListTagsResponseSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .get('/2017-03-31/tags/:ARN', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20170331Model.ListTagsParams,
    headers: _20170331Model.ListTagsHeaders,
    response: {
      200: 'ListTagsResponse',
      480: 'ServiceException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterValueException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Returns a function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a>. You can also view tags with <a>GetFunction</a>.',
      operationId: 'ListTags',
    },
  })
  .post('/2017-03-31/tags/:ARN', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: _20170331Model.TagResourceParams,
    headers: _20170331Model.TagResourceHeaders,
    body: _20170331Model.TagResourceBody,
    response: {
      204: t.Void(),
      480: 'ServiceException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterValueException',
      483: 'TooManyRequestsException',
      484: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        'Adds <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to a function.',
      operationId: 'TagResource',
    },
  })
