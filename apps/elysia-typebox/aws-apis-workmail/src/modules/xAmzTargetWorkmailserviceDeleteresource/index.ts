import { Elysia } from 'elysia'
import {
  DeleteResourceRequestSchema,
  DeleteResourceResponseSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeleteresourceModel } from './model'

export const xAmzTargetWorkmailserviceDeleteresource = new Elysia()
  .model({
    DeleteResourceRequest: DeleteResourceRequestSchema,
    DeleteResourceResponse: DeleteResourceResponseSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceId: ResourceIdSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeleteResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeleteresourceModel.DeleteResourceHeaders,
    body: 'DeleteResourceRequest',
    response: {
      200: 'DeleteResourceResponse',
      480: 'EntityStateException',
      481: 'InvalidParameterException',
      482: 'OrganizationNotFoundException',
      483: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified resource.',
      operationId: 'DeleteResource',
    },
  })
