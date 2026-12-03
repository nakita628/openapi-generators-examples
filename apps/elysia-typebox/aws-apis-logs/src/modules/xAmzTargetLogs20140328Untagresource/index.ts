import { Elysia, t } from 'elysia'
import {
  AmazonResourceNameSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328UntagresourceModel } from './model'

export const xAmzTargetLogs20140328Untagresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Removes one or more tags from the specified resource.',
      operationId: 'UntagResource',
    },
  })
