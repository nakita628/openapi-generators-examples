import { Elysia } from 'elysia'
import {
  AccessEffectSchema,
  EntityIdentifierSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  GetImpersonationRoleEffectRequestSchema,
  GetImpersonationRoleEffectResponseSchema,
  ImpersonationMatchedRuleSchema,
  ImpersonationMatchedRuleListSchema,
  ImpersonationRoleIdSchema,
  ImpersonationRoleTypeSchema,
  ImpersonationRuleIdSchema,
  ImpersonationRuleNameSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceGetimpersonationroleeffectModel } from './model'

export const xAmzTargetWorkmailserviceGetimpersonationroleeffect = new Elysia()
  .model({
    AccessEffect: AccessEffectSchema,
    EntityIdentifier: EntityIdentifierSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    GetImpersonationRoleEffectRequest: GetImpersonationRoleEffectRequestSchema,
    GetImpersonationRoleEffectResponse: GetImpersonationRoleEffectResponseSchema,
    ImpersonationMatchedRule: ImpersonationMatchedRuleSchema,
    ImpersonationMatchedRuleList: ImpersonationMatchedRuleListSchema,
    ImpersonationRoleId: ImpersonationRoleIdSchema,
    ImpersonationRoleType: ImpersonationRoleTypeSchema,
    ImpersonationRuleId: ImpersonationRuleIdSchema,
    ImpersonationRuleName: ImpersonationRuleNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceGetimpersonationroleeffectModel.GetImpersonationRoleEffectHeaders,
    body: 'GetImpersonationRoleEffectRequest',
    response: {
      200: 'GetImpersonationRoleEffectResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'ResourceNotFoundException',
      484: 'EntityNotFoundException',
      485: 'EntityStateException',
    },
    detail: {
      tags: [],
      description: 'Tests whether the given impersonation role can impersonate a target user.',
      operationId: 'GetImpersonationRoleEffect',
    },
  })
