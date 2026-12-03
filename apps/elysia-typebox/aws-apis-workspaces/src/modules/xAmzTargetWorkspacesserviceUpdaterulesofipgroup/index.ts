import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  IpGroupIdSchema,
  IpRuleSchema,
  IpRuleDescSchema,
  IpRuleItemSchema,
  IpRuleListSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateRulesOfIpGroupRequestSchema,
  UpdateRulesOfIpGroupResultSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceUpdaterulesofipgroupModel } from './model'

export const xAmzTargetWorkspacesserviceUpdaterulesofipgroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    IpGroupId: IpGroupIdSchema,
    IpRule: IpRuleSchema,
    IpRuleDesc: IpRuleDescSchema,
    IpRuleItem: IpRuleItemSchema,
    IpRuleList: IpRuleListSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateRulesOfIpGroupRequest: UpdateRulesOfIpGroupRequestSchema,
    UpdateRulesOfIpGroupResult: UpdateRulesOfIpGroupResultSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceUpdaterulesofipgroupModel.UpdateRulesOfIpGroupHeaders,
    body: 'UpdateRulesOfIpGroupRequest',
    response: {
      200: 'UpdateRulesOfIpGroupResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'ResourceLimitExceededException',
      483: 'InvalidResourceStateException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Replaces the current rules of the specified IP access control group with the specified rules.',
      operationId: 'UpdateRulesOfIpGroup',
    },
  })
