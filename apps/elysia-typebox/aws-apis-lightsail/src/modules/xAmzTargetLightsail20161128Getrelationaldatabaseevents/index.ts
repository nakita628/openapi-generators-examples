import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetRelationalDatabaseEventsRequestSchema,
  GetRelationalDatabaseEventsResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  RelationalDatabaseEventSchema,
  RelationalDatabaseEventListSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  StringListSchema,
  UnauthenticatedExceptionSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetrelationaldatabaseeventsModel } from './model'

export const xAmzTargetLightsail20161128Getrelationaldatabaseevents = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetRelationalDatabaseEventsRequest: GetRelationalDatabaseEventsRequestSchema,
    GetRelationalDatabaseEventsResult: GetRelationalDatabaseEventsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    RelationalDatabaseEvent: RelationalDatabaseEventSchema,
    RelationalDatabaseEventList: RelationalDatabaseEventListSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    StringList: StringListSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetrelationaldatabaseeventsModel.GetRelationalDatabaseEventsHeaders,
      body: 'GetRelationalDatabaseEventsRequest',
      response: {
        200: 'GetRelationalDatabaseEventsResult',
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
        description: 'Returns a list of events for a specific database in Amazon Lightsail.',
        operationId: 'GetRelationalDatabaseEvents',
      },
    },
  )
