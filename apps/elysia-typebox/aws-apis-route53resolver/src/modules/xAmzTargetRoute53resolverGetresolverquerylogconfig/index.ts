import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  ArnSchema,
  CountSchema,
  CreatorRequestIdSchema,
  DestinationArnSchema,
  GetResolverQueryLogConfigRequestSchema,
  GetResolverQueryLogConfigResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResolverQueryLogConfigSchema,
  ResolverQueryLogConfigNameSchema,
  ResolverQueryLogConfigStatusSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ShareStatusSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetresolverquerylogconfigModel } from './model'

export const xAmzTargetRoute53resolverGetresolverquerylogconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    Arn: ArnSchema,
    Count: CountSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    DestinationArn: DestinationArnSchema,
    GetResolverQueryLogConfigRequest: GetResolverQueryLogConfigRequestSchema,
    GetResolverQueryLogConfigResponse: GetResolverQueryLogConfigResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResolverQueryLogConfig: ResolverQueryLogConfigSchema,
    ResolverQueryLogConfigName: ResolverQueryLogConfigNameSchema,
    ResolverQueryLogConfigStatus: ResolverQueryLogConfigStatusSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ShareStatus: ShareStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetRoute53resolverGetresolverquerylogconfigModel.GetResolverQueryLogConfigHeaders,
    body: 'GetResolverQueryLogConfigRequest',
    response: {
      200: 'GetResolverQueryLogConfigResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Gets information about a specified Resolver query logging configuration, such as the number of VPCs that the configuration is logging queries for and the location that logs are sent to. ',
      operationId: 'GetResolverQueryLogConfig',
    },
  })
