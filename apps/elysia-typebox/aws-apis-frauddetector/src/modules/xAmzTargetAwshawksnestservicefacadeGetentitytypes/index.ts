import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EntityTypeSchema,
  GetEntityTypesRequestSchema,
  GetEntityTypesResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  EntityTypeListSchema,
  EntityTypesMaxResultsSchema,
  FraudDetectorArnSchema,
  IdentifierSchema,
  StringSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetentitytypesModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetentitytypes = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EntityType: EntityTypeSchema,
    GetEntityTypesRequest: GetEntityTypesRequestSchema,
    GetEntityTypesResult: GetEntityTypesResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    EntityTypeList: EntityTypeListSchema,
    EntityTypesMaxResults: EntityTypesMaxResultsSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    Identifier: IdentifierSchema,
    String: StringSchema,
    Time: TimeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEntityTypes',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwshawksnestservicefacadeGetentitytypesModel.GetEntityTypesQuery,
      headers: XAmzTargetAwshawksnestservicefacadeGetentitytypesModel.GetEntityTypesHeaders,
      body: 'GetEntityTypesRequest',
      response: {
        200: 'GetEntityTypesResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Gets all entity types or a specific entity type if a name is specified. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetEntityTypesResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ',
        operationId: 'GetEntityTypes',
      },
    },
  )
