import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BackTestAnomalyDetectorResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { BacktestanomalydetectorModel } from './model'

export const backtestanomalydetector = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BackTestAnomalyDetectorResponse: BackTestAnomalyDetectorResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/BackTestAnomalyDetector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BacktestanomalydetectorModel.BackTestAnomalyDetectorHeaders,
    body: BacktestanomalydetectorModel.BackTestAnomalyDetectorBody,
    response: {
      200: 'BackTestAnomalyDetectorResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'TooManyRequestsException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Runs a backtest for anomaly detection for the specified resource.',
      operationId: 'BackTestAnomalyDetector',
    },
  })
