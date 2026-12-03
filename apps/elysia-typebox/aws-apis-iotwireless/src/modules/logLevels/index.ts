import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  GetLogLevelsByResourceTypesResponseSchema,
  InternalServerExceptionSchema,
  LogLevelSchema,
  ResetAllResourceLogLevelsResponseSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateLogLevelsByResourceTypesResponseSchema,
  ValidationExceptionSchema,
  WirelessDeviceEventSchema,
  WirelessDeviceEventLogOptionSchema,
  WirelessDeviceEventLogOptionListSchema,
  WirelessDeviceLogOptionSchema,
  WirelessDeviceLogOptionListSchema,
  WirelessDeviceTypeSchema,
  WirelessGatewayEventSchema,
  WirelessGatewayEventLogOptionSchema,
  WirelessGatewayEventLogOptionListSchema,
  WirelessGatewayLogOptionSchema,
  WirelessGatewayLogOptionListSchema,
  WirelessGatewayTypeSchema,
} from '../../components/schemas'
import { LogLevelsModel } from './model'

export const logLevels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    GetLogLevelsByResourceTypesResponse: GetLogLevelsByResourceTypesResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    LogLevel: LogLevelSchema,
    ResetAllResourceLogLevelsResponse: ResetAllResourceLogLevelsResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateLogLevelsByResourceTypesResponse: UpdateLogLevelsByResourceTypesResponseSchema,
    ValidationException: ValidationExceptionSchema,
    WirelessDeviceEvent: WirelessDeviceEventSchema,
    WirelessDeviceEventLogOption: WirelessDeviceEventLogOptionSchema,
    WirelessDeviceEventLogOptionList: WirelessDeviceEventLogOptionListSchema,
    WirelessDeviceLogOption: WirelessDeviceLogOptionSchema,
    WirelessDeviceLogOptionList: WirelessDeviceLogOptionListSchema,
    WirelessDeviceType: WirelessDeviceTypeSchema,
    WirelessGatewayEvent: WirelessGatewayEventSchema,
    WirelessGatewayEventLogOption: WirelessGatewayEventLogOptionSchema,
    WirelessGatewayEventLogOptionList: WirelessGatewayEventLogOptionListSchema,
    WirelessGatewayLogOption: WirelessGatewayLogOptionSchema,
    WirelessGatewayLogOptionList: WirelessGatewayLogOptionListSchema,
    WirelessGatewayType: WirelessGatewayTypeSchema,
  })
  .get('/log-levels', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LogLevelsModel.GetLogLevelsByResourceTypesHeaders,
    response: {
      200: 'GetLogLevelsByResourceTypesResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Returns current default log levels or log levels by resource types. Based on resource types, log levels can be for wireless device log options or wireless gateway log options.',
      operationId: 'GetLogLevelsByResourceTypes',
    },
  })
  .post('/log-levels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LogLevelsModel.UpdateLogLevelsByResourceTypesHeaders,
    body: LogLevelsModel.UpdateLogLevelsByResourceTypesBody,
    response: {
      200: 'UpdateLogLevelsByResourceTypesResponse',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "Set default log level, or log levels by resource types. This can be for wireless device log options or wireless gateways log options and is used to control the log messages that'll be displayed in CloudWatch.",
      operationId: 'UpdateLogLevelsByResourceTypes',
    },
  })
  .delete('/log-levels', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LogLevelsModel.ResetAllResourceLogLevelsHeaders,
    response: {
      204: 'ResetAllResourceLogLevelsResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Removes the log-level overrides for all resources; both wireless devices and wireless gateways.',
      operationId: 'ResetAllResourceLogLevels',
    },
  })
