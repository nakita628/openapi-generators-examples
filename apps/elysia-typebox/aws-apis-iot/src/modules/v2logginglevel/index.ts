import { Elysia, t } from 'elysia'
import {
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListV2LoggingLevelsResponseSchema,
  LogLevelSchema,
  LogTargetSchema,
  LogTargetConfigurationSchema,
  LogTargetConfigurationsSchema,
  LogTargetNameSchema,
  LogTargetTypeSchema,
  NextTokenSchema,
  NotConfiguredExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { V2logginglevelModel } from './model'

export const v2logginglevel = new Elysia()
  .model({
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListV2LoggingLevelsResponse: ListV2LoggingLevelsResponseSchema,
    LogLevel: LogLevelSchema,
    LogTarget: LogTargetSchema,
    LogTargetConfiguration: LogTargetConfigurationSchema,
    LogTargetConfigurations: LogTargetConfigurationsSchema,
    LogTargetName: LogTargetNameSchema,
    LogTargetType: LogTargetTypeSchema,
    NextToken: NextTokenSchema,
    NotConfiguredException: NotConfiguredExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .get('/v2LoggingLevel', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2logginglevelModel.ListV2LoggingLevelsQuery,
    headers: V2logginglevelModel.ListV2LoggingLevelsHeaders,
    response: {
      200: 'ListV2LoggingLevelsResponse',
      480: 'InternalException',
      481: 'NotConfiguredException',
      482: 'InvalidRequestException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists logging levels.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListV2LoggingLevels</a> action.</p>',
      operationId: 'ListV2LoggingLevels',
    },
  })
  .post('/v2LoggingLevel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2logginglevelModel.SetV2LoggingLevelHeaders,
    body: V2logginglevelModel.SetV2LoggingLevelBody,
    response: {
      200: t.Void(),
      480: 'InternalException',
      481: 'NotConfiguredException',
      482: 'InvalidRequestException',
      483: 'ServiceUnavailableException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the logging level.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetV2LoggingLevel</a> action.</p>',
      operationId: 'SetV2LoggingLevel',
    },
  })
