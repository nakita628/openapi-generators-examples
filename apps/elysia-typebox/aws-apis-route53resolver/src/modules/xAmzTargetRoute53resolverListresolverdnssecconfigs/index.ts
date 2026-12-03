import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  FilterSchema,
  FilterNameSchema,
  FilterValueSchema,
  FilterValuesSchema,
  FiltersSchema,
  InternalServiceErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListResolverDnssecConfigsRequestSchema,
  ListResolverDnssecConfigsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResolverDNSSECValidationStatusSchema,
  ResolverDnssecConfigSchema,
  ResolverDnssecConfigListSchema,
  ResourceIdSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListresolverdnssecconfigsModel } from './model'

export const xAmzTargetRoute53resolverListresolverdnssecconfigs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    Filter: FilterSchema,
    FilterName: FilterNameSchema,
    FilterValue: FilterValueSchema,
    FilterValues: FilterValuesSchema,
    Filters: FiltersSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListResolverDnssecConfigsRequest: ListResolverDnssecConfigsRequestSchema,
    ListResolverDnssecConfigsResponse: ListResolverDnssecConfigsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResolverDNSSECValidationStatus: ResolverDNSSECValidationStatusSchema,
    ResolverDnssecConfig: ResolverDnssecConfigSchema,
    ResolverDnssecConfigList: ResolverDnssecConfigListSchema,
    ResourceId: ResourceIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetRoute53resolverListresolverdnssecconfigsModel.ListResolverDnssecConfigsQuery,
      headers:
        XAmzTargetRoute53resolverListresolverdnssecconfigsModel.ListResolverDnssecConfigsHeaders,
      body: 'ListResolverDnssecConfigsRequest',
      response: {
        200: 'ListResolverDnssecConfigsResponse',
        480: 'InvalidNextTokenException',
        481: 'InvalidParameterException',
        482: 'InvalidRequestException',
        483: 'InternalServiceErrorException',
        484: 'ThrottlingException',
        485: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Lists the configurations for DNSSEC validation that are associated with the current Amazon Web Services account.',
        operationId: 'ListResolverDnssecConfigs',
      },
    },
  )
