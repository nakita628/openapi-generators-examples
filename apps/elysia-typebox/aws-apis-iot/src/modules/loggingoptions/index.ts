import { Elysia, t } from 'elysia'
import {
  AwsArnSchema,
  GetLoggingOptionsResponseSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LogLevelSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { LoggingoptionsModel } from './model'

export const loggingoptions = new Elysia()
  .model({
    AwsArn: AwsArnSchema,
    GetLoggingOptionsResponse: GetLoggingOptionsResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LogLevel: LogLevelSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .get('/loggingOptions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LoggingoptionsModel.GetLoggingOptionsHeaders,
    response: {
      200: 'GetLoggingOptionsResponse',
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the logging options.</p> <p>NOTE: use of this command is not recommended. Use <code>GetV2LoggingOptions</code> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetLoggingOptions</a> action.</p>',
      operationId: 'GetLoggingOptions',
    },
  })
  .post('/loggingOptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LoggingoptionsModel.SetLoggingOptionsHeaders,
    body: LoggingoptionsModel.SetLoggingOptionsBody,
    response: {
      200: t.Void(),
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the logging options.</p> <p>NOTE: use of this command is not recommended. Use <code>SetV2LoggingOptions</code> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetLoggingOptions</a> action.</p>',
      operationId: 'SetLoggingOptions',
    },
  })
