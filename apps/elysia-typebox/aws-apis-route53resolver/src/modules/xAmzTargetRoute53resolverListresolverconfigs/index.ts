import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  InternalServiceErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListResolverConfigsMaxResultSchema,
  ListResolverConfigsRequestSchema,
  ListResolverConfigsResponseSchema,
  NextTokenSchema,
  ResolverAutodefinedReverseStatusSchema,
  ResolverConfigSchema,
  ResolverConfigListSchema,
  ResourceIdSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListresolverconfigsModel } from './model'

export const xAmzTargetRoute53resolverListresolverconfigs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListResolverConfigsMaxResult: ListResolverConfigsMaxResultSchema,
    ListResolverConfigsRequest: ListResolverConfigsRequestSchema,
    ListResolverConfigsResponse: ListResolverConfigsResponseSchema,
    NextToken: NextTokenSchema,
    ResolverAutodefinedReverseStatus: ResolverAutodefinedReverseStatusSchema,
    ResolverConfig: ResolverConfigSchema,
    ResolverConfigList: ResolverConfigListSchema,
    ResourceId: ResourceIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.ListResolverConfigs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRoute53resolverListresolverconfigsModel.ListResolverConfigsQuery,
    headers: XAmzTargetRoute53resolverListresolverconfigsModel.ListResolverConfigsHeaders,
    body: 'ListResolverConfigsRequest',
    response: {
      200: 'ListResolverConfigsResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
      485: 'AccessDeniedException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the Resolver configurations that you have defined. Route 53 Resolver uses the configurations to manage DNS resolution behavior for your VPCs.',
      operationId: 'ListResolverConfigs',
    },
  })
