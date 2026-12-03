import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  MaxTagsCountSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListtagsforresourceModel } from './model'

export const xAmzTargetAmazonathenaListtagsforresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTagsForResourceInput: ListTagsForResourceInputSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    MaxTagsCount: MaxTagsCountSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListTagsForResource', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListtagsforresourceModel.ListTagsForResourceQuery,
    headers: XAmzTargetAmazonathenaListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceInput',
    response: {
      200: 'ListTagsForResourceOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags associated with an Athena resource.',
      operationId: 'ListTagsForResource',
    },
  })
