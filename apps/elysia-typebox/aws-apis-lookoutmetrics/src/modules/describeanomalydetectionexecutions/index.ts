import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AnomalyDetectionTaskStatusSchema,
  AnomalyDetectionTaskStatusMessageSchema,
  DescribeAnomalyDetectionExecutionsResponseSchema,
  ExecutionListSchema,
  ExecutionStatusSchema,
  InternalServerExceptionSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TimestampStringSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DescribeanomalydetectionexecutionsModel } from './model'

export const describeanomalydetectionexecutions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AnomalyDetectionTaskStatus: AnomalyDetectionTaskStatusSchema,
    AnomalyDetectionTaskStatusMessage: AnomalyDetectionTaskStatusMessageSchema,
    DescribeAnomalyDetectionExecutionsResponse: DescribeAnomalyDetectionExecutionsResponseSchema,
    ExecutionList: ExecutionListSchema,
    ExecutionStatus: ExecutionStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TimestampString: TimestampStringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DescribeAnomalyDetectionExecutions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: DescribeanomalydetectionexecutionsModel.DescribeAnomalyDetectionExecutionsQuery,
    headers: DescribeanomalydetectionexecutionsModel.DescribeAnomalyDetectionExecutionsHeaders,
    body: DescribeanomalydetectionexecutionsModel.DescribeAnomalyDetectionExecutionsBody,
    response: {
      200: 'DescribeAnomalyDetectionExecutionsResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'TooManyRequestsException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Returns information about the status of the specified anomaly detection jobs.',
      operationId: 'DescribeAnomalyDetectionExecutions',
    },
  })
