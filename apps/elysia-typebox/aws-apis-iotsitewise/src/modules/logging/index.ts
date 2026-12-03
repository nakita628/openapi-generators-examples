import { Elysia } from 'elysia'
import {
  ConflictingOperationExceptionSchema,
  DescribeLoggingOptionsResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LoggingLevelSchema,
  LoggingOptionsSchema,
  PutLoggingOptionsResponseSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { LoggingModel } from './model'

export const logging = new Elysia()
  .model({
    ConflictingOperationException: ConflictingOperationExceptionSchema,
    DescribeLoggingOptionsResponse: DescribeLoggingOptionsResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LoggingLevel: LoggingLevelSchema,
    LoggingOptions: LoggingOptionsSchema,
    PutLoggingOptionsResponse: PutLoggingOptionsResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/logging', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LoggingModel.DescribeLoggingOptionsHeaders,
    response: {
      200: 'DescribeLoggingOptionsResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the current IoT SiteWise logging options.',
      operationId: 'DescribeLoggingOptions',
    },
  })
  .put('/logging', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LoggingModel.PutLoggingOptionsHeaders,
    body: LoggingModel.PutLoggingOptionsBody,
    response: {
      200: 'PutLoggingOptionsResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ConflictingOperationException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Sets logging options for IoT SiteWise.',
      operationId: 'PutLoggingOptions',
    },
  })
