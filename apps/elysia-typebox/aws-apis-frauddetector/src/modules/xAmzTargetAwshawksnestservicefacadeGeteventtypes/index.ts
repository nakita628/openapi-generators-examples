import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EventIngestionSchema,
  EventTypeSchema,
  GetEventTypesRequestSchema,
  GetEventTypesResultSchema,
  IngestedEventStatisticsSchema,
  InternalServerExceptionSchema,
  ListOfStringsSchema,
  LongSchema,
  NonEmptyListOfStringsSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  EventTypeListSchema,
  EventTypesMaxResultsSchema,
  FraudDetectorArnSchema,
  IdentifierSchema,
  StringSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGeteventtypesModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGeteventtypes = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EventIngestion: EventIngestionSchema,
    EventType: EventTypeSchema,
    GetEventTypesRequest: GetEventTypesRequestSchema,
    GetEventTypesResult: GetEventTypesResultSchema,
    IngestedEventStatistics: IngestedEventStatisticsSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListOfStrings: ListOfStringsSchema,
    Long: LongSchema,
    NonEmptyListOfStrings: NonEmptyListOfStringsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    EventTypeList: EventTypeListSchema,
    EventTypesMaxResults: EventTypesMaxResultsSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    Identifier: IdentifierSchema,
    String: StringSchema,
    Time: TimeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventTypes',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwshawksnestservicefacadeGeteventtypesModel.GetEventTypesQuery,
      headers: XAmzTargetAwshawksnestservicefacadeGeteventtypesModel.GetEventTypesHeaders,
      body: 'GetEventTypesRequest',
      response: {
        200: 'GetEventTypesResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Gets all event types or a specific event type if name is provided. This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 5 and 10. To get the next page results, provide the pagination token from the <code>GetEventTypesResponse</code> as part of your request. A null pagination token fetches the records from the beginning. ',
        operationId: 'GetEventTypes',
      },
    },
  )
