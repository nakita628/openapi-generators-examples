import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidResourceIdSchema,
  InvalidResourceTypeSchema,
  KeyListSchema,
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
  ResourceIdSchema,
  ResourceTypeForTaggingSchema,
  TagKeySchema,
  TooManyUpdatesSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmRemovetagsfromresourceModel } from './model'

export const xAmzTargetAmazonssmRemovetagsfromresource = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidResourceId: InvalidResourceIdSchema,
    InvalidResourceType: InvalidResourceTypeSchema,
    KeyList: KeyListSchema,
    RemoveTagsFromResourceRequest: RemoveTagsFromResourceRequestSchema,
    RemoveTagsFromResourceResult: RemoveTagsFromResourceResultSchema,
    ResourceId: ResourceIdSchema,
    ResourceTypeForTagging: ResourceTypeForTaggingSchema,
    TagKey: TagKeySchema,
    TooManyUpdates: TooManyUpdatesSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.RemoveTagsFromResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmRemovetagsfromresourceModel.RemoveTagsFromResourceHeaders,
    body: 'RemoveTagsFromResourceRequest',
    response: {
      200: 'RemoveTagsFromResourceResult',
      480: 'InvalidResourceType',
      481: 'InvalidResourceId',
      482: 'InternalServerError',
      483: 'TooManyUpdates',
    },
    detail: {
      tags: [],
      description: 'Removes tag keys from the specified resource.',
      operationId: 'RemoveTagsFromResource',
    },
  })
