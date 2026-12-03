import { Elysia } from 'elysia'
import {
  AccessControlRuleActionSchema,
  AccessControlRuleEffectSchema,
  AccessControlRuleNameSchema,
  AccessControlRuleNameListSchema,
  EntityNotFoundExceptionSchema,
  GetAccessControlEffectRequestSchema,
  GetAccessControlEffectResponseSchema,
  ImpersonationRoleIdSchema,
  InvalidParameterExceptionSchema,
  IpAddressSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceGetaccesscontroleffectModel } from './model'

export const xAmzTargetWorkmailserviceGetaccesscontroleffect = new Elysia()
  .model({
    AccessControlRuleAction: AccessControlRuleActionSchema,
    AccessControlRuleEffect: AccessControlRuleEffectSchema,
    AccessControlRuleName: AccessControlRuleNameSchema,
    AccessControlRuleNameList: AccessControlRuleNameListSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetAccessControlEffectRequest: GetAccessControlEffectRequestSchema,
    GetAccessControlEffectResponse: GetAccessControlEffectResponseSchema,
    ImpersonationRoleId: ImpersonationRoleIdSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpAddress: IpAddressSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.GetAccessControlEffect', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceGetaccesscontroleffectModel.GetAccessControlEffectHeaders,
    body: 'GetAccessControlEffectRequest',
    response: {
      200: 'GetAccessControlEffectResponse',
      480: 'EntityNotFoundException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterException',
      483: 'OrganizationNotFoundException',
      484: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        "Gets the effects of an organization's access control rules as they apply to a specified IPv4 address, access protocol action, and user ID or impersonation role ID. You must provide either the user ID or impersonation role ID. Impersonation role ID can only be used with Action EWS.",
      operationId: 'GetAccessControlEffect',
    },
  })
