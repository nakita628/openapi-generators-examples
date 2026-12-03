import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CountSchema,
  FilterSchema,
  FilterNameSchema,
  FilterValueSchema,
  FilterValuesSchema,
  FiltersSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListResolverQueryLogConfigAssociationsRequestSchema,
  ListResolverQueryLogConfigAssociationsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResolverQueryLogConfigAssociationSchema,
  ResolverQueryLogConfigAssociationErrorSchema,
  ResolverQueryLogConfigAssociationErrorMessageSchema,
  ResolverQueryLogConfigAssociationListSchema,
  ResolverQueryLogConfigAssociationStatusSchema,
  ResourceIdSchema,
  Rfc3339TimeStringSchema,
  SortByKeySchema,
  SortOrderSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListresolverquerylogconfigassociationsModel } from './model'

export const xAmzTargetRoute53resolverListresolverquerylogconfigassociations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Count: CountSchema,
    Filter: FilterSchema,
    FilterName: FilterNameSchema,
    FilterValue: FilterValueSchema,
    FilterValues: FilterValuesSchema,
    Filters: FiltersSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListResolverQueryLogConfigAssociationsRequest:
      ListResolverQueryLogConfigAssociationsRequestSchema,
    ListResolverQueryLogConfigAssociationsResponse:
      ListResolverQueryLogConfigAssociationsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResolverQueryLogConfigAssociation: ResolverQueryLogConfigAssociationSchema,
    ResolverQueryLogConfigAssociationError: ResolverQueryLogConfigAssociationErrorSchema,
    ResolverQueryLogConfigAssociationErrorMessage:
      ResolverQueryLogConfigAssociationErrorMessageSchema,
    ResolverQueryLogConfigAssociationList: ResolverQueryLogConfigAssociationListSchema,
    ResolverQueryLogConfigAssociationStatus: ResolverQueryLogConfigAssociationStatusSchema,
    ResourceId: ResourceIdSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    SortByKey: SortByKeySchema,
    SortOrder: SortOrderSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetRoute53resolverListresolverquerylogconfigassociationsModel.ListResolverQueryLogConfigAssociationsQuery,
      headers:
        XAmzTargetRoute53resolverListresolverquerylogconfigassociationsModel.ListResolverQueryLogConfigAssociationsHeaders,
      body: 'ListResolverQueryLogConfigAssociationsRequest',
      response: {
        200: 'ListResolverQueryLogConfigAssociationsResponse',
        480: 'InvalidParameterException',
        481: 'InvalidRequestException',
        482: 'LimitExceededException',
        483: 'InternalServiceErrorException',
        484: 'ThrottlingException',
        485: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Lists information about associations between Amazon VPCs and query logging configurations.',
        operationId: 'ListResolverQueryLogConfigAssociations',
      },
    },
  )
