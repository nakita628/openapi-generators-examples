import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  GetResolverRulePolicyRequestSchema,
  GetResolverRulePolicyResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ResolverRulePolicySchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetresolverrulepolicyModel } from './model'

export const xAmzTargetRoute53resolverGetresolverrulepolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    GetResolverRulePolicyRequest: GetResolverRulePolicyRequestSchema,
    GetResolverRulePolicyResponse: GetResolverRulePolicyResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResolverRulePolicy: ResolverRulePolicySchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.GetResolverRulePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverGetresolverrulepolicyModel.GetResolverRulePolicyHeaders,
    body: 'GetResolverRulePolicyRequest',
    response: {
      200: 'GetResolverRulePolicyResponse',
      480: 'InvalidParameterException',
      481: 'UnknownResourceException',
      482: 'InternalServiceErrorException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Gets information about the Resolver rule policy for a specified rule. A Resolver rule policy includes the rule that you want to share with another account, the account that you want to share the rule with, and the Resolver operations that you want to allow the account to use. ',
      operationId: 'GetResolverRulePolicy',
    },
  })
