import { Elysia, t } from 'elysia'
import {
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeysSchema,
  UntagResourceRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UntagresourceModel } from './model'

export const xAmzTargetOpsworks20130218Untagresource = new Elysia()
  .model({
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description: 'Removes tags from a specified stack or layer.',
      operationId: 'UntagResource',
    },
  })
