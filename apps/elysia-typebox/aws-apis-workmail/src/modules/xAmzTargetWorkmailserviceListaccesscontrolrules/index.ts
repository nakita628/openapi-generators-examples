import { Elysia } from 'elysia'
import {
  AccessControlRuleSchema,
  AccessControlRuleActionSchema,
  AccessControlRuleDescriptionSchema,
  AccessControlRuleEffectSchema,
  AccessControlRuleNameSchema,
  AccessControlRulesListSchema,
  ActionsListSchema,
  ImpersonationRoleIdSchema,
  ImpersonationRoleIdListSchema,
  IpRangeSchema,
  IpRangeListSchema,
  ListAccessControlRulesRequestSchema,
  ListAccessControlRulesResponseSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  TimestampSchema,
  UserIdListSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListaccesscontrolrulesModel } from './model'

export const xAmzTargetWorkmailserviceListaccesscontrolrules = new Elysia()
  .model({
    AccessControlRule: AccessControlRuleSchema,
    AccessControlRuleAction: AccessControlRuleActionSchema,
    AccessControlRuleDescription: AccessControlRuleDescriptionSchema,
    AccessControlRuleEffect: AccessControlRuleEffectSchema,
    AccessControlRuleName: AccessControlRuleNameSchema,
    AccessControlRulesList: AccessControlRulesListSchema,
    ActionsList: ActionsListSchema,
    ImpersonationRoleId: ImpersonationRoleIdSchema,
    ImpersonationRoleIdList: ImpersonationRoleIdListSchema,
    IpRange: IpRangeSchema,
    IpRangeList: IpRangeListSchema,
    ListAccessControlRulesRequest: ListAccessControlRulesRequestSchema,
    ListAccessControlRulesResponse: ListAccessControlRulesResponseSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Timestamp: TimestampSchema,
    UserIdList: UserIdListSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListAccessControlRules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceListaccesscontrolrulesModel.ListAccessControlRulesHeaders,
    body: 'ListAccessControlRulesRequest',
    response: {
      200: 'ListAccessControlRulesResponse',
      480: 'OrganizationNotFoundException',
      481: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Lists the access control rules for the specified organization.',
      operationId: 'ListAccessControlRules',
    },
  })
