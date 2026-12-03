import { Elysia } from 'elysia'
import {
  CreateResourceRequestSchema,
  CreateResourceResponseSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  InvalidParameterExceptionSchema,
  NameAvailabilityExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ReservedNameExceptionSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceCreateresourceModel } from './model'

export const xAmzTargetWorkmailserviceCreateresource = new Elysia()
  .model({
    CreateResourceRequest: CreateResourceRequestSchema,
    CreateResourceResponse: CreateResourceResponseSchema,
    DirectoryServiceAuthenticationFailedException:
      DirectoryServiceAuthenticationFailedExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NameAvailabilityException: NameAvailabilityExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ReservedNameException: ReservedNameExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.CreateResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceCreateresourceModel.CreateResourceHeaders,
    body: 'CreateResourceRequest',
    response: {
      200: 'CreateResourceResponse',
      480: 'DirectoryServiceAuthenticationFailedException',
      481: 'DirectoryUnavailableException',
      482: 'InvalidParameterException',
      483: 'NameAvailabilityException',
      484: 'OrganizationNotFoundException',
      485: 'OrganizationStateException',
      486: 'ReservedNameException',
    },
    detail: {
      tags: [],
      description: 'Creates a new WorkMail resource.',
      operationId: 'CreateResource',
    },
  })
