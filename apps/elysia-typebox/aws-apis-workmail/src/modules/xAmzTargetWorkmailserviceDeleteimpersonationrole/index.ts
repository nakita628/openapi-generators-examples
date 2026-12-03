import { Elysia } from 'elysia'
import {
  DeleteImpersonationRoleRequestSchema,
  DeleteImpersonationRoleResponseSchema,
  ImpersonationRoleIdSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeleteimpersonationroleModel } from './model'

export const xAmzTargetWorkmailserviceDeleteimpersonationrole = new Elysia()
  .model({
    DeleteImpersonationRoleRequest: DeleteImpersonationRoleRequestSchema,
    DeleteImpersonationRoleResponse: DeleteImpersonationRoleResponseSchema,
    ImpersonationRoleId: ImpersonationRoleIdSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeleteImpersonationRole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeleteimpersonationroleModel.DeleteImpersonationRoleHeaders,
    body: 'DeleteImpersonationRoleRequest',
    response: {
      200: 'DeleteImpersonationRoleResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Deletes an impersonation role for the given WorkMail organization.',
      operationId: 'DeleteImpersonationRole',
    },
  })
