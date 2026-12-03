import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  IpGroupIdSchema,
  IpRevokedRuleListSchema,
  IpRuleSchema,
  ResourceNotFoundExceptionSchema,
  RevokeIpRulesRequestSchema,
  RevokeIpRulesResultSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceRevokeiprulesModel } from './model'

export const xAmzTargetWorkspacesserviceRevokeiprules = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    IpGroupId: IpGroupIdSchema,
    IpRevokedRuleList: IpRevokedRuleListSchema,
    IpRule: IpRuleSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RevokeIpRulesRequest: RevokeIpRulesRequestSchema,
    RevokeIpRulesResult: RevokeIpRulesResultSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.RevokeIpRules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceRevokeiprulesModel.RevokeIpRulesHeaders,
    body: 'RevokeIpRulesRequest',
    response: {
      200: 'RevokeIpRulesResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'InvalidResourceStateException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Removes one or more rules from the specified IP access control group.',
      operationId: 'RevokeIpRules',
    },
  })
