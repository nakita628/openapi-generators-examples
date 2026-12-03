import { Elysia } from 'elysia'
import {
  ComprehendArnSchema,
  ConcurrentModificationExceptionSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127TagresourceModel } from './model'

export const xAmzTargetComprehend20171127Tagresource = new Elysia()
  .model({
    ComprehendArn: ComprehendArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'InvalidRequestException',
      481: 'ConcurrentModificationException',
      482: 'ResourceNotFoundException',
      483: 'TooManyTagsException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Associates a specific tag with an Amazon Comprehend resource. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
      operationId: 'TagResource',
    },
  })
