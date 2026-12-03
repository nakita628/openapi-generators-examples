import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AutodefinedReverseFlagSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResolverAutodefinedReverseStatusSchema,
  ResolverConfigSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateResolverConfigRequestSchema,
  UpdateResolverConfigResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverUpdateresolverconfigModel } from './model'

export const xAmzTargetRoute53resolverUpdateresolverconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AutodefinedReverseFlag: AutodefinedReverseFlagSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResolverAutodefinedReverseStatus: ResolverAutodefinedReverseStatusSchema,
    ResolverConfig: ResolverConfigSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateResolverConfigRequest: UpdateResolverConfigRequestSchema,
    UpdateResolverConfigResponse: UpdateResolverConfigResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.UpdateResolverConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverUpdateresolverconfigModel.UpdateResolverConfigHeaders,
    body: 'UpdateResolverConfigRequest',
    response: {
      200: 'UpdateResolverConfigResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ResourceUnavailableException',
      484: 'LimitExceededException',
      485: 'InternalServiceErrorException',
      486: 'ThrottlingException',
      487: 'AccessDeniedException',
      488: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Updates the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud.',
      operationId: 'UpdateResolverConfig',
    },
  })
