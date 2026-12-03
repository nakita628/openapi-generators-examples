import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  GetResolverConfigRequestSchema,
  GetResolverConfigResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ResolverAutodefinedReverseStatusSchema,
  ResolverConfigSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetresolverconfigModel } from './model'

export const xAmzTargetRoute53resolverGetresolverconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    GetResolverConfigRequest: GetResolverConfigRequestSchema,
    GetResolverConfigResponse: GetResolverConfigResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResolverAutodefinedReverseStatus: ResolverAutodefinedReverseStatusSchema,
    ResolverConfig: ResolverConfigSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.GetResolverConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverGetresolverconfigModel.GetResolverConfigHeaders,
    body: 'GetResolverConfigRequest',
    response: {
      200: 'GetResolverConfigResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud.',
      operationId: 'GetResolverConfig',
    },
  })
