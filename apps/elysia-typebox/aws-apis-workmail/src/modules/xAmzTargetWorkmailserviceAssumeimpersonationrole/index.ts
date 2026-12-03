import { Elysia } from 'elysia'
import {
  AssumeImpersonationRoleRequestSchema,
  AssumeImpersonationRoleResponseSchema,
  ExpiresInSchema,
  ImpersonationRoleIdSchema,
  ImpersonationTokenSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceAssumeimpersonationroleModel } from './model'

export const xAmzTargetWorkmailserviceAssumeimpersonationrole = new Elysia()
  .model({
    AssumeImpersonationRoleRequest: AssumeImpersonationRoleRequestSchema,
    AssumeImpersonationRoleResponse: AssumeImpersonationRoleResponseSchema,
    ExpiresIn: ExpiresInSchema,
    ImpersonationRoleId: ImpersonationRoleIdSchema,
    ImpersonationToken: ImpersonationTokenSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.AssumeImpersonationRole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceAssumeimpersonationroleModel.AssumeImpersonationRoleHeaders,
    body: 'AssumeImpersonationRoleRequest',
    response: {
      200: 'AssumeImpersonationRoleResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Assumes an impersonation role for the given WorkMail organization. This method returns an authentication token you can use to make impersonated calls.',
      operationId: 'AssumeImpersonationRole',
    },
  })
