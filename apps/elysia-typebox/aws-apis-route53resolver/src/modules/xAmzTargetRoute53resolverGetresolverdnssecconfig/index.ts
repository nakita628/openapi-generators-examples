import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  GetResolverDnssecConfigRequestSchema,
  GetResolverDnssecConfigResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResolverDNSSECValidationStatusSchema,
  ResolverDnssecConfigSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetresolverdnssecconfigModel } from './model'

export const xAmzTargetRoute53resolverGetresolverdnssecconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    GetResolverDnssecConfigRequest: GetResolverDnssecConfigRequestSchema,
    GetResolverDnssecConfigResponse: GetResolverDnssecConfigResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResolverDNSSECValidationStatus: ResolverDNSSECValidationStatusSchema,
    ResolverDnssecConfig: ResolverDnssecConfigSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverGetresolverdnssecconfigModel.GetResolverDnssecConfigHeaders,
    body: 'GetResolverDnssecConfigRequest',
    response: {
      200: 'GetResolverDnssecConfigResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'InvalidRequestException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Gets DNSSEC validation information for a specified resource.',
      operationId: 'GetResolverDnssecConfig',
    },
  })
