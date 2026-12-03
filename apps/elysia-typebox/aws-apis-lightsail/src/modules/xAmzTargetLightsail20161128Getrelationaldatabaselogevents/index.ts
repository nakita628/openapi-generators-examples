import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetRelationalDatabaseLogEventsRequestSchema,
  GetRelationalDatabaseLogEventsResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  LogEventSchema,
  LogEventListSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetrelationaldatabaselogeventsModel } from './model'

export const xAmzTargetLightsail20161128Getrelationaldatabaselogevents = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetRelationalDatabaseLogEventsRequest: GetRelationalDatabaseLogEventsRequestSchema,
    GetRelationalDatabaseLogEventsResult: GetRelationalDatabaseLogEventsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    LogEvent: LogEventSchema,
    LogEventList: LogEventListSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetrelationaldatabaselogeventsModel.GetRelationalDatabaseLogEventsHeaders,
      body: 'GetRelationalDatabaseLogEventsRequest',
      response: {
        200: 'GetRelationalDatabaseLogEventsResult',
        480: 'ServiceException',
        481: 'InvalidInputException',
        482: 'NotFoundException',
        483: 'OperationFailureException',
        484: 'AccessDeniedException',
        485: 'AccountSetupInProgressException',
        486: 'UnauthenticatedException',
      },
      detail: {
        tags: [],
        description: 'Returns a list of log events for a database in Amazon Lightsail.',
        operationId: 'GetRelationalDatabaseLogEvents',
      },
    },
  )
