import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetOutcomesRequestSchema,
  GetOutcomesResultSchema,
  InternalServerExceptionSchema,
  OutcomeSchema,
  OutcomeListSchema,
  OutcomesMaxResultsSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  FraudDetectorArnSchema,
  IdentifierSchema,
  StringSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetoutcomesModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetoutcomes = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetOutcomesRequest: GetOutcomesRequestSchema,
    GetOutcomesResult: GetOutcomesResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    Outcome: OutcomeSchema,
    OutcomeList: OutcomeListSchema,
    OutcomesMaxResults: OutcomesMaxResultsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    Identifier: IdentifierSchema,
    String: StringSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.GetOutcomes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwshawksnestservicefacadeGetoutcomesModel.GetOutcomesQuery,
    headers: XAmzTargetAwshawksnestservicefacadeGetoutcomesModel.GetOutcomesHeaders,
    body: 'GetOutcomesRequest',
    response: {
      200: 'GetOutcomesResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Gets one or more outcomes. This is a paginated API. If you provide a null <code>maxResults</code>, this actions retrieves a maximum of 100 records per page. If you provide a <code>maxResults</code>, the value must be between 50 and 100. To get the next page results, provide the pagination token from the <code>GetOutcomesResult</code> as part of your request. A null pagination token fetches the records from the beginning. ',
      operationId: 'GetOutcomes',
    },
  })
