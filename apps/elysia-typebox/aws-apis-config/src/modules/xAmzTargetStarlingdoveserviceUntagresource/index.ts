import { Elysia, t } from 'elysia'
import {
  AmazonResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceUntagresourceModel } from './model'

export const xAmzTargetStarlingdoveserviceUntagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description: 'Deletes specified tags from a resource.',
      operationId: 'UntagResource',
    },
  })
