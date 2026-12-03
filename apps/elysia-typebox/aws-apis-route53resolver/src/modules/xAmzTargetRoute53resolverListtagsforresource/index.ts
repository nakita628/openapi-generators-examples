import { Elysia } from 'elysia'
import {
  ArnSchema,
  InternalServiceErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListtagsforresourceModel } from './model'

export const xAmzTargetRoute53resolverListtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.ListTagsForResource', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRoute53resolverListtagsforresourceModel.ListTagsForResourceQuery,
    headers: XAmzTargetRoute53resolverListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
      484: 'InternalServiceErrorException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags that you associated with the specified resource.',
      operationId: 'ListTagsForResource',
    },
  })
