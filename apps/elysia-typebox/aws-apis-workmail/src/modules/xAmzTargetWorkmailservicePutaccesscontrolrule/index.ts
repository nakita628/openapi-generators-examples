import { Elysia } from 'elysia'
import {
  AccessControlRuleActionSchema,
  AccessControlRuleDescriptionSchema,
  AccessControlRuleEffectSchema,
  AccessControlRuleNameSchema,
  ActionsListSchema,
  EntityNotFoundExceptionSchema,
  ImpersonationRoleIdSchema,
  ImpersonationRoleIdListSchema,
  InvalidParameterExceptionSchema,
  IpRangeSchema,
  IpRangeListSchema,
  LimitExceededExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PutAccessControlRuleRequestSchema,
  PutAccessControlRuleResponseSchema,
  ResourceNotFoundExceptionSchema,
  UserIdListSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailservicePutaccesscontrolruleModel } from './model'

export const xAmzTargetWorkmailservicePutaccesscontrolrule = new Elysia()
  .model({
    AccessControlRuleAction: AccessControlRuleActionSchema,
    AccessControlRuleDescription: AccessControlRuleDescriptionSchema,
    AccessControlRuleEffect: AccessControlRuleEffectSchema,
    AccessControlRuleName: AccessControlRuleNameSchema,
    ActionsList: ActionsListSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ImpersonationRoleId: ImpersonationRoleIdSchema,
    ImpersonationRoleIdList: ImpersonationRoleIdListSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpRange: IpRangeSchema,
    IpRangeList: IpRangeListSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    PutAccessControlRuleRequest: PutAccessControlRuleRequestSchema,
    PutAccessControlRuleResponse: PutAccessControlRuleResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UserIdList: UserIdListSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.PutAccessControlRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailservicePutaccesscontrolruleModel.PutAccessControlRuleHeaders,
    body: 'PutAccessControlRuleRequest',
    response: {
      200: 'PutAccessControlRuleResponse',
      480: 'LimitExceededException',
      481: 'InvalidParameterException',
      482: 'EntityNotFoundException',
      483: 'ResourceNotFoundException',
      484: 'OrganizationNotFoundException',
      485: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Adds a new access control rule for the specified organization. The rule allows or denies access to the organization for the specified IPv4 addresses, access protocol actions, user IDs and impersonation IDs. Adding a new rule with the same name as an existing rule replaces the older rule.',
      operationId: 'PutAccessControlRule',
    },
  })
