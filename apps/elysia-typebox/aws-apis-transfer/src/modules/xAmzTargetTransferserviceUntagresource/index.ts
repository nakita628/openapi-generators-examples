import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagKeySchema,
  TagKeysSchema,
  UntagResourceRequestSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceUntagresourceModel } from './model'

export const xAmzTargetTransferserviceUntagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
  })
  .post('/#X-Amz-Target=TransferService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: t.Void(),
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Detaches a key-value pair from a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities.</p> <p>No response is returned from this call.</p>',
      operationId: 'UntagResource',
    },
  })
