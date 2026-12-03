import { Elysia } from 'elysia'
import {
  InvalidRequestExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { ListtagsforresourceModel } from './model'

export const listtagsforresource = new Elysia()
  .model({
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/ListTagsForResource', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListtagsforresourceModel.ListTagsForResourceQuery,
    headers: ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: ListtagsforresourceModel.ListTagsForResourceBody,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of tags that are applied to the specified Amazon Web Services X-Ray group or sampling rule.',
      operationId: 'ListTagsForResource',
    },
  })
