import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  BooleanSchema,
  FirewallRuleGroupPolicySchema,
  InternalServiceErrorExceptionSchema,
  PutFirewallRuleGroupPolicyRequestSchema,
  PutFirewallRuleGroupPolicyResponseSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverPutfirewallrulegrouppolicyModel } from './model'

export const xAmzTargetRoute53resolverPutfirewallrulegrouppolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    Boolean: BooleanSchema,
    FirewallRuleGroupPolicy: FirewallRuleGroupPolicySchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    PutFirewallRuleGroupPolicyRequest: PutFirewallRuleGroupPolicyRequestSchema,
    PutFirewallRuleGroupPolicyResponse: PutFirewallRuleGroupPolicyResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetRoute53resolverPutfirewallrulegrouppolicyModel.PutFirewallRuleGroupPolicyHeaders,
    body: 'PutFirewallRuleGroupPolicyRequest',
    response: {
      200: 'PutFirewallRuleGroupPolicyResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Attaches an Identity and Access Management (Amazon Web Services IAM) policy for sharing the rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
      operationId: 'PutFirewallRuleGroupPolicy',
    },
  })
