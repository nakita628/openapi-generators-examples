import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidResourceIdSchema,
  InvalidResourceTypeSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResultSchema,
  ResourceIdSchema,
  ResourceTypeForTaggingSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmListtagsforresourceModel } from './model'

export const xAmzTargetAmazonssmListtagsforresource = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidResourceId: InvalidResourceIdSchema,
    InvalidResourceType: InvalidResourceTypeSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResult: ListTagsForResourceResultSchema,
    ResourceId: ResourceIdSchema,
    ResourceTypeForTagging: ResourceTypeForTaggingSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResult',
      480: 'InvalidResourceType',
      481: 'InvalidResourceId',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of the tags assigned to the specified resource.</p> <p>For information about the ID format for each supported resource type, see <a>AddTagsToResource</a>.</p>',
      operationId: 'ListTagsForResource',
    },
  })
