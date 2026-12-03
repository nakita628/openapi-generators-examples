import { Elysia } from 'elysia'
import {
  ComprehendArnSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127ListtagsforresourceModel } from './model'

export const xAmzTargetComprehend20171127Listtagsforresource = new Elysia()
  .model({
    ComprehendArn: ComprehendArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists all tags associated with a given Amazon Comprehend resource. ',
      operationId: 'ListTagsForResource',
    },
  })
