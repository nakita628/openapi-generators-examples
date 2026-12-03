import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  BooleanSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidPolicyDocumentSchema,
  PutResolverRulePolicyRequestSchema,
  PutResolverRulePolicyResponseSchema,
  ResolverRulePolicySchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverPutresolverrulepolicyModel } from './model'

export const xAmzTargetRoute53resolverPutresolverrulepolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    Boolean: BooleanSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidPolicyDocument: InvalidPolicyDocumentSchema,
    PutResolverRulePolicyRequest: PutResolverRulePolicyRequestSchema,
    PutResolverRulePolicyResponse: PutResolverRulePolicyResponseSchema,
    ResolverRulePolicy: ResolverRulePolicySchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.PutResolverRulePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverPutresolverrulepolicyModel.PutResolverRulePolicyHeaders,
    body: 'PutResolverRulePolicyRequest',
    response: {
      200: 'PutResolverRulePolicyResponse',
      480: 'InvalidPolicyDocument',
      481: 'InvalidParameterException',
      482: 'UnknownResourceException',
      483: 'InternalServiceErrorException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Specifies an Amazon Web Services rule that you want to share with another account, the account that you want to share the rule with, and the operations that you want the account to be able to perform on the rule.',
      operationId: 'PutResolverRulePolicy',
    },
  })
