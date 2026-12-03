import { Elysia } from 'elysia'
import {
  ArnSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListtagsforresourceModel } from './model'

export const xAmzTargetTransferserviceListtagsforresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListTagsForResource', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListtagsforresourceModel.ListTagsForResourceQuery,
    headers: XAmzTargetTransferserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a user, server, or role.',
      operationId: 'ListTagsForResource',
    },
  })
