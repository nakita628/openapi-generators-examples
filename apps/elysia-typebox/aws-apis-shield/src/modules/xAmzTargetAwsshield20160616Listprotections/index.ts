import { Elysia } from 'elysia'
import {
  ApplicationLayerAutomaticResponseConfigurationSchema,
  ApplicationLayerAutomaticResponseStatusSchema,
  BlockActionSchema,
  CountActionSchema,
  HealthCheckIdSchema,
  HealthCheckIdsSchema,
  InclusionProtectionFiltersSchema,
  InternalErrorExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListProtectionsRequestSchema,
  ListProtectionsResponseSchema,
  MaxResultsSchema,
  ProtectedResourceTypeSchema,
  ProtectedResourceTypeFiltersSchema,
  ProtectionSchema,
  ProtectionIdSchema,
  ProtectionNameSchema,
  ProtectionNameFiltersSchema,
  ProtectionsSchema,
  ResourceArnSchema,
  ResourceArnFiltersSchema,
  ResourceNotFoundExceptionSchema,
  ResponseActionSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616ListprotectionsModel } from './model'

export const xAmzTargetAwsshield20160616Listprotections = new Elysia()
  .model({
    ApplicationLayerAutomaticResponseConfiguration:
      ApplicationLayerAutomaticResponseConfigurationSchema,
    ApplicationLayerAutomaticResponseStatus: ApplicationLayerAutomaticResponseStatusSchema,
    BlockAction: BlockActionSchema,
    CountAction: CountActionSchema,
    HealthCheckId: HealthCheckIdSchema,
    HealthCheckIds: HealthCheckIdsSchema,
    InclusionProtectionFilters: InclusionProtectionFiltersSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    ListProtectionsRequest: ListProtectionsRequestSchema,
    ListProtectionsResponse: ListProtectionsResponseSchema,
    MaxResults: MaxResultsSchema,
    ProtectedResourceType: ProtectedResourceTypeSchema,
    ProtectedResourceTypeFilters: ProtectedResourceTypeFiltersSchema,
    Protection: ProtectionSchema,
    ProtectionId: ProtectionIdSchema,
    ProtectionName: ProtectionNameSchema,
    ProtectionNameFilters: ProtectionNameFiltersSchema,
    Protections: ProtectionsSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArnFilters: ResourceArnFiltersSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResponseAction: ResponseActionSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.ListProtections', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsshield20160616ListprotectionsModel.ListProtectionsQuery,
    headers: XAmzTargetAwsshield20160616ListprotectionsModel.ListProtectionsHeaders,
    body: 'ListProtectionsRequest',
    response: {
      200: 'ListProtectionsResponse',
      480: 'InternalErrorException',
      481: 'ResourceNotFoundException',
      482: 'InvalidPaginationTokenException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves <a>Protection</a> objects for the account. You can retrieve all protections or you can provide filtering criteria and retrieve just the subset of protections that match the criteria. ',
      operationId: 'ListProtections',
    },
  })
