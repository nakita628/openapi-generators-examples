import { Elysia } from 'elysia'
import {
  ImpersonationRoleSchema,
  ImpersonationRoleIdSchema,
  ImpersonationRoleListSchema,
  ImpersonationRoleNameSchema,
  ImpersonationRoleTypeSchema,
  InvalidParameterExceptionSchema,
  ListImpersonationRolesRequestSchema,
  ListImpersonationRolesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListimpersonationrolesModel } from './model'

export const xAmzTargetWorkmailserviceListimpersonationroles = new Elysia()
  .model({
    ImpersonationRole: ImpersonationRoleSchema,
    ImpersonationRoleId: ImpersonationRoleIdSchema,
    ImpersonationRoleList: ImpersonationRoleListSchema,
    ImpersonationRoleName: ImpersonationRoleNameSchema,
    ImpersonationRoleType: ImpersonationRoleTypeSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListImpersonationRolesRequest: ListImpersonationRolesRequestSchema,
    ListImpersonationRolesResponse: ListImpersonationRolesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListImpersonationRoles', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListimpersonationrolesModel.ListImpersonationRolesQuery,
    headers: XAmzTargetWorkmailserviceListimpersonationrolesModel.ListImpersonationRolesHeaders,
    body: 'ListImpersonationRolesRequest',
    response: {
      200: 'ListImpersonationRolesResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Lists all the impersonation roles for the given WorkMail organization.',
      operationId: 'ListImpersonationRoles',
    },
  })
