import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DataSourceSchema,
  DataTypeSchema,
  GetVariablesRequestSchema,
  GetVariablesResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  VariableSchema,
  VariableListSchema,
  VariablesMaxResultsSchema,
  FraudDetectorArnSchema,
  StringSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetvariablesModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetvariables = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DataSource: DataSourceSchema,
    DataType: DataTypeSchema,
    GetVariablesRequest: GetVariablesRequestSchema,
    GetVariablesResult: GetVariablesResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Variable: VariableSchema,
    VariableList: VariableListSchema,
    VariablesMaxResults: VariablesMaxResultsSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    String: StringSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.GetVariables', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwshawksnestservicefacadeGetvariablesModel.GetVariablesQuery,
    headers: XAmzTargetAwshawksnestservicefacadeGetvariablesModel.GetVariablesHeaders,
    body: 'GetVariablesRequest',
    response: {
      200: 'GetVariablesResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Gets all of the variables or the specific variable. This is a paginated API. Providing null <code>maxSizePerPage</code> results in retrieving maximum of 100 records per page. If you provide <code>maxSizePerPage</code> the value must be between 50 and 100. To get the next page result, a provide a pagination token from <code>GetVariablesResult</code> as part of your request. Null pagination token fetches the records from the beginning. ',
      operationId: 'GetVariables',
    },
  })
