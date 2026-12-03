import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  BooleanSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidPolicyDocumentSchema,
  InvalidRequestExceptionSchema,
  PutResolverQueryLogConfigPolicyRequestSchema,
  PutResolverQueryLogConfigPolicyResponseSchema,
  ResolverQueryLogConfigPolicySchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverPutresolverquerylogconfigpolicyModel } from './model'

export const xAmzTargetRoute53resolverPutresolverquerylogconfigpolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    Boolean: BooleanSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidPolicyDocument: InvalidPolicyDocumentSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PutResolverQueryLogConfigPolicyRequest: PutResolverQueryLogConfigPolicyRequestSchema,
    PutResolverQueryLogConfigPolicyResponse: PutResolverQueryLogConfigPolicyResponseSchema,
    ResolverQueryLogConfigPolicy: ResolverQueryLogConfigPolicySchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53resolverPutresolverquerylogconfigpolicyModel.PutResolverQueryLogConfigPolicyHeaders,
      body: 'PutResolverQueryLogConfigPolicyRequest',
      response: {
        200: 'PutResolverQueryLogConfigPolicyResponse',
        480: 'InvalidPolicyDocument',
        481: 'InvalidParameterException',
        482: 'InvalidRequestException',
        483: 'UnknownResourceException',
        484: 'InternalServiceErrorException',
        485: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Specifies an Amazon Web Services account that you want to share a query logging configuration with, the query logging configuration that you want to share, and the operations that you want the account to be able to perform on the configuration.',
        operationId: 'PutResolverQueryLogConfigPolicy',
      },
    },
  )
