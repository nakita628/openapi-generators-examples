import { Elysia, t } from 'elysia'
import {
  AwsArnSchema,
  DisableAllLogsSchema,
  GetV2LoggingOptionsResponseSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LogLevelSchema,
  NotConfiguredExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { V2loggingoptionsModel } from './model'

export const v2loggingoptions = new Elysia()
  .model({
    AwsArn: AwsArnSchema,
    DisableAllLogs: DisableAllLogsSchema,
    GetV2LoggingOptionsResponse: GetV2LoggingOptionsResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LogLevel: LogLevelSchema,
    NotConfiguredException: NotConfiguredExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .get('/v2LoggingOptions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2loggingoptionsModel.GetV2LoggingOptionsHeaders,
    response: {
      200: 'GetV2LoggingOptionsResponse',
      480: 'InternalException',
      481: 'NotConfiguredException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the fine grained logging options.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetV2LoggingOptions</a> action.</p>',
      operationId: 'GetV2LoggingOptions',
    },
  })
  .post('/v2LoggingOptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2loggingoptionsModel.SetV2LoggingOptionsHeaders,
    body: V2loggingoptionsModel.SetV2LoggingOptionsBody,
    response: {
      200: t.Void(),
      480: 'InternalException',
      481: 'InvalidRequestException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the logging options for the V2 logging service.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetV2LoggingOptions</a> action.</p>',
      operationId: 'SetV2LoggingOptions',
    },
  })
