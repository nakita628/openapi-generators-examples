import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EventPredictionSummarySchema,
  EventPredictionsMaxResultsSchema,
  FilterConditionSchema,
  InternalServerExceptionSchema,
  ListEventPredictionsRequestSchema,
  ListEventPredictionsResultSchema,
  ListOfEventPredictionSummariesSchema,
  PredictionTimeRangeSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  FilterStringSchema,
  IdentifierSchema,
  StringSchema,
  TimeSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeListeventpredictionsModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeListeventpredictions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EventPredictionSummary: EventPredictionSummarySchema,
    EventPredictionsMaxResults: EventPredictionsMaxResultsSchema,
    FilterCondition: FilterConditionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListEventPredictionsRequest: ListEventPredictionsRequestSchema,
    ListEventPredictionsResult: ListEventPredictionsResultSchema,
    ListOfEventPredictionSummaries: ListOfEventPredictionSummariesSchema,
    PredictionTimeRange: PredictionTimeRangeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    FilterString: FilterStringSchema,
    Identifier: IdentifierSchema,
    String: StringSchema,
    Time: TimeSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.ListEventPredictions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwshawksnestservicefacadeListeventpredictionsModel.ListEventPredictionsQuery,
      headers:
        XAmzTargetAwshawksnestservicefacadeListeventpredictionsModel.ListEventPredictionsHeaders,
      body: 'ListEventPredictionsRequest',
      response: {
        200: 'ListEventPredictionsResult',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets a list of past predictions. The list can be filtered by detector ID, detector version ID, event ID, event type, or by specifying a time period. If filter is not specified, the most recent prediction is returned.</p> <p>For example, the following filter lists all past predictions for <code>xyz</code> event type - <code>{ "eventType":{ "value": "xyz" }” } </code> </p> <p>This is a paginated API. If you provide a null <code>maxResults</code>, this action will retrieve a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 50 and 100. To get the next page results, provide the <code>nextToken</code> from the response as part of your request. A null <code>nextToken</code> fetches the records from the beginning. </p>',
        operationId: 'ListEventPredictions',
      },
    },
  )
