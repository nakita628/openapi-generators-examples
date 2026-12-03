import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  GetResolverQueryLogConfigPolicyRequestSchema,
  GetResolverQueryLogConfigPolicyResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResolverQueryLogConfigPolicySchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetresolverquerylogconfigpolicyModel } from './model'

export const xAmzTargetRoute53resolverGetresolverquerylogconfigpolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    GetResolverQueryLogConfigPolicyRequest: GetResolverQueryLogConfigPolicyRequestSchema,
    GetResolverQueryLogConfigPolicyResponse: GetResolverQueryLogConfigPolicyResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResolverQueryLogConfigPolicy: ResolverQueryLogConfigPolicySchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53resolverGetresolverquerylogconfigpolicyModel.GetResolverQueryLogConfigPolicyHeaders,
      body: 'GetResolverQueryLogConfigPolicyRequest',
      response: {
        200: 'GetResolverQueryLogConfigPolicyResponse',
        480: 'InvalidParameterException',
        481: 'InvalidRequestException',
        482: 'UnknownResourceException',
        483: 'InternalServiceErrorException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Gets information about a query logging policy. A query logging policy specifies the Resolver query logging operations and resources that you want to allow another Amazon Web Services account to be able to use.',
        operationId: 'GetResolverQueryLogConfigPolicy',
      },
    },
  )
