import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BatchGetVariableErrorSchema,
  BatchGetVariableErrorListSchema,
  BatchGetVariableRequestSchema,
  BatchGetVariableResultSchema,
  DataSourceSchema,
  DataTypeSchema,
  InternalServerExceptionSchema,
  NameListSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  VariableSchema,
  VariableListSchema,
  FraudDetectorArnSchema,
  IntegerSchema,
  StringSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeBatchgetvariableModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeBatchgetvariable = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BatchGetVariableError: BatchGetVariableErrorSchema,
    BatchGetVariableErrorList: BatchGetVariableErrorListSchema,
    BatchGetVariableRequest: BatchGetVariableRequestSchema,
    BatchGetVariableResult: BatchGetVariableResultSchema,
    DataSource: DataSourceSchema,
    DataType: DataTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    NameList: NameListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Variable: VariableSchema,
    VariableList: VariableListSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    Integer: IntegerSchema,
    String: StringSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.BatchGetVariable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeBatchgetvariableModel.BatchGetVariableHeaders,
    body: 'BatchGetVariableRequest',
    response: {
      200: 'BatchGetVariableResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Gets a batch of variables.',
      operationId: 'BatchGetVariable',
    },
  })
