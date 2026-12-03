import { Elysia } from 'elysia'
import {
  AccessEffectSchema,
  EntityIdentifierSchema,
  GetImpersonationRoleRequestSchema,
  GetImpersonationRoleResponseSchema,
  ImpersonationRoleDescriptionSchema,
  ImpersonationRoleIdSchema,
  ImpersonationRoleNameSchema,
  ImpersonationRoleTypeSchema,
  ImpersonationRuleSchema,
  ImpersonationRuleDescriptionSchema,
  ImpersonationRuleIdSchema,
  ImpersonationRuleListSchema,
  ImpersonationRuleNameSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TargetUsersSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceGetimpersonationroleModel } from './model'

export const xAmzTargetWorkmailserviceGetimpersonationrole = new Elysia()
  .model({
    AccessEffect: AccessEffectSchema,
    EntityIdentifier: EntityIdentifierSchema,
    GetImpersonationRoleRequest: GetImpersonationRoleRequestSchema,
    GetImpersonationRoleResponse: GetImpersonationRoleResponseSchema,
    ImpersonationRoleDescription: ImpersonationRoleDescriptionSchema,
    ImpersonationRoleId: ImpersonationRoleIdSchema,
    ImpersonationRoleName: ImpersonationRoleNameSchema,
    ImpersonationRoleType: ImpersonationRoleTypeSchema,
    ImpersonationRule: ImpersonationRuleSchema,
    ImpersonationRuleDescription: ImpersonationRuleDescriptionSchema,
    ImpersonationRuleId: ImpersonationRuleIdSchema,
    ImpersonationRuleList: ImpersonationRuleListSchema,
    ImpersonationRuleName: ImpersonationRuleNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TargetUsers: TargetUsersSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.GetImpersonationRole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceGetimpersonationroleModel.GetImpersonationRoleHeaders,
    body: 'GetImpersonationRoleRequest',
    response: {
      200: 'GetImpersonationRoleResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Gets the impersonation role details for the given WorkMail organization.',
      operationId: 'GetImpersonationRole',
    },
  })
