import { Elysia } from 'elysia'
import {
  AssociateDelegateToResourceRequestSchema,
  AssociateDelegateToResourceResponseSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceIdSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceAssociatedelegatetoresourceModel } from './model'

export const xAmzTargetWorkmailserviceAssociatedelegatetoresource = new Elysia()
  .model({
    AssociateDelegateToResourceRequest: AssociateDelegateToResourceRequestSchema,
    AssociateDelegateToResourceResponse: AssociateDelegateToResourceResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceId: ResourceIdSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.AssociateDelegateToResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceAssociatedelegatetoresourceModel.AssociateDelegateToResourceHeaders,
    body: 'AssociateDelegateToResourceRequest',
    response: {
      200: 'AssociateDelegateToResourceResponse',
      480: 'EntityNotFoundException',
      481: 'EntityStateException',
      482: 'InvalidParameterException',
      483: 'OrganizationNotFoundException',
      484: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: "Adds a member (user or group) to the resource's set of delegates.",
      operationId: 'AssociateDelegateToResource',
    },
  })
