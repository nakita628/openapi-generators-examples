import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizeIpRulesRequestSchema,
  AuthorizeIpRulesResultSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  IpGroupIdSchema,
  IpRuleSchema,
  IpRuleDescSchema,
  IpRuleItemSchema,
  IpRuleListSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceAuthorizeiprulesModel } from './model'

export const xAmzTargetWorkspacesserviceAuthorizeiprules = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizeIpRulesRequest: AuthorizeIpRulesRequestSchema,
    AuthorizeIpRulesResult: AuthorizeIpRulesResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    IpGroupId: IpGroupIdSchema,
    IpRule: IpRuleSchema,
    IpRuleDesc: IpRuleDescSchema,
    IpRuleItem: IpRuleItemSchema,
    IpRuleList: IpRuleListSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.AuthorizeIpRules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceAuthorizeiprulesModel.AuthorizeIpRulesHeaders,
    body: 'AuthorizeIpRulesRequest',
    response: {
      200: 'AuthorizeIpRulesResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'ResourceLimitExceededException',
      483: 'InvalidResourceStateException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds one or more rules to the specified IP access control group.</p> <p>This action gives users permission to access their WorkSpaces from the CIDR address ranges specified in the rules.</p>',
      operationId: 'AuthorizeIpRules',
    },
  })
