import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  FirewallRuleGroupPolicySchema,
  GetFirewallRuleGroupPolicyRequestSchema,
  GetFirewallRuleGroupPolicyResponseSchema,
  InternalServiceErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetfirewallrulegrouppolicyModel } from './model'

export const xAmzTargetRoute53resolverGetfirewallrulegrouppolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    FirewallRuleGroupPolicy: FirewallRuleGroupPolicySchema,
    GetFirewallRuleGroupPolicyRequest: GetFirewallRuleGroupPolicyRequestSchema,
    GetFirewallRuleGroupPolicyResponse: GetFirewallRuleGroupPolicyResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetRoute53resolverGetfirewallrulegrouppolicyModel.GetFirewallRuleGroupPolicyHeaders,
    body: 'GetFirewallRuleGroupPolicyRequest',
    response: {
      200: 'GetFirewallRuleGroupPolicyResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Returns the Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
      operationId: 'GetFirewallRuleGroupPolicy',
    },
  })
