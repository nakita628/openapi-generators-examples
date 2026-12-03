import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResolverDNSSECValidationStatusSchema,
  ResolverDnssecConfigSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateResolverDnssecConfigRequestSchema,
  UpdateResolverDnssecConfigResponseSchema,
  ValidationSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverUpdateresolverdnssecconfigModel } from './model'

export const xAmzTargetRoute53resolverUpdateresolverdnssecconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResolverDNSSECValidationStatus: ResolverDNSSECValidationStatusSchema,
    ResolverDnssecConfig: ResolverDnssecConfigSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateResolverDnssecConfigRequest: UpdateResolverDnssecConfigRequestSchema,
    UpdateResolverDnssecConfigResponse: UpdateResolverDnssecConfigResponseSchema,
    Validation: ValidationSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetRoute53resolverUpdateresolverdnssecconfigModel.UpdateResolverDnssecConfigHeaders,
    body: 'UpdateResolverDnssecConfigRequest',
    response: {
      200: 'UpdateResolverDnssecConfigResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'InvalidRequestException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Updates an existing DNSSEC validation configuration. If there is no existing DNSSEC validation configuration, one is created.',
      operationId: 'UpdateResolverDnssecConfig',
    },
  })
