import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListtagsforresourceModel } from './model'

export const xAmzTargetWorkmailserviceListtagsforresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: { 200: 'ListTagsForResourceResponse', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description: 'Lists the tags applied to an WorkMail organization resource.',
      operationId: 'ListTagsForResource',
    },
  })
