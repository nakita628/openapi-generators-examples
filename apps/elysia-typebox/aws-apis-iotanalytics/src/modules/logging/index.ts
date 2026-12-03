import { Elysia, t } from 'elysia'
import {
  DescribeLoggingOptionsResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
  LoggingOptionsSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { LoggingModel } from './model'

export const logging = new Elysia()
  .model({
    DescribeLoggingOptionsResponse: DescribeLoggingOptionsResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LoggingEnabled: LoggingEnabledSchema,
    LoggingLevel: LoggingLevelSchema,
    LoggingOptions: LoggingOptionsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/logging', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LoggingModel.DescribeLoggingOptionsHeaders,
    response: {
      200: 'DescribeLoggingOptionsResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ServiceUnavailableException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the current settings of the IoT Analytics logging options.',
      operationId: 'DescribeLoggingOptions',
    },
  })
  .put('/logging', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LoggingModel.PutLoggingOptionsHeaders,
    body: LoggingModel.PutLoggingOptionsBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ServiceUnavailableException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets or updates the IoT Analytics logging options.</p> <p>If you update the value of any <code>loggingOptions</code> field, it takes up to one minute for the change to take effect. Also, if you change the policy attached to the role you specified in the <code>roleArn</code> field (for example, to correct an invalid policy), it takes up to five minutes for that change to take effect. </p>',
      operationId: 'PutLoggingOptions',
    },
  })
