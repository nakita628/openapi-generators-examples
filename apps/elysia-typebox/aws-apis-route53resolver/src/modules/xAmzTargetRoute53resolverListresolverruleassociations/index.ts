import { Elysia } from 'elysia'
import {
  FilterSchema,
  FilterNameSchema,
  FilterValueSchema,
  FilterValuesSchema,
  FiltersSchema,
  InternalServiceErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListResolverRuleAssociationsRequestSchema,
  ListResolverRuleAssociationsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  ResolverRuleAssociationSchema,
  ResolverRuleAssociationStatusSchema,
  ResolverRuleAssociationsSchema,
  ResourceIdSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListresolverruleassociationsModel } from './model'

export const xAmzTargetRoute53resolverListresolverruleassociations = new Elysia()
  .model({
    Filter: FilterSchema,
    FilterName: FilterNameSchema,
    FilterValue: FilterValueSchema,
    FilterValues: FilterValuesSchema,
    Filters: FiltersSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListResolverRuleAssociationsRequest: ListResolverRuleAssociationsRequestSchema,
    ListResolverRuleAssociationsResponse: ListResolverRuleAssociationsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ResolverRuleAssociation: ResolverRuleAssociationSchema,
    ResolverRuleAssociationStatus: ResolverRuleAssociationStatusSchema,
    ResolverRuleAssociations: ResolverRuleAssociationsSchema,
    ResourceId: ResourceIdSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetRoute53resolverListresolverruleassociationsModel.ListResolverRuleAssociationsQuery,
      headers:
        XAmzTargetRoute53resolverListresolverruleassociationsModel.ListResolverRuleAssociationsHeaders,
      body: 'ListResolverRuleAssociationsRequest',
      response: {
        200: 'ListResolverRuleAssociationsResponse',
        480: 'InvalidNextTokenException',
        481: 'InvalidRequestException',
        482: 'InvalidParameterException',
        483: 'InternalServiceErrorException',
        484: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          'Lists the associations that were created between Resolver rules and VPCs using the current Amazon Web Services account.',
        operationId: 'ListResolverRuleAssociations',
      },
    },
  )
