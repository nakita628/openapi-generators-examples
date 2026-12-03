import { Elysia } from 'elysia'
import {
  DisassociateDelegateFromResourceRequestSchema,
  DisassociateDelegateFromResourceResponseSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceIdSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDisassociatedelegatefromresourceModel } from './model'

export const xAmzTargetWorkmailserviceDisassociatedelegatefromresource = new Elysia()
  .model({
    DisassociateDelegateFromResourceRequest: DisassociateDelegateFromResourceRequestSchema,
    DisassociateDelegateFromResourceResponse: DisassociateDelegateFromResourceResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceId: ResourceIdSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkmailserviceDisassociatedelegatefromresourceModel.DisassociateDelegateFromResourceHeaders,
      body: 'DisassociateDelegateFromResourceRequest',
      response: {
        200: 'DisassociateDelegateFromResourceResponse',
        480: 'EntityNotFoundException',
        481: 'EntityStateException',
        482: 'InvalidParameterException',
        483: 'OrganizationNotFoundException',
        484: 'OrganizationStateException',
      },
      detail: {
        tags: [],
        description: "Removes a member from the resource's set of delegates.",
        operationId: 'DisassociateDelegateFromResource',
      },
    },
  )
