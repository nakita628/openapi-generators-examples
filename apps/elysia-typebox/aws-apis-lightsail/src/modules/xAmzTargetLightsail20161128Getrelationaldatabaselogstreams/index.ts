import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetRelationalDatabaseLogStreamsRequestSchema,
  GetRelationalDatabaseLogStreamsResultSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  StringListSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetrelationaldatabaselogstreamsModel } from './model'

export const xAmzTargetLightsail20161128Getrelationaldatabaselogstreams = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetRelationalDatabaseLogStreamsRequest: GetRelationalDatabaseLogStreamsRequestSchema,
    GetRelationalDatabaseLogStreamsResult: GetRelationalDatabaseLogStreamsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    StringList: StringListSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetrelationaldatabaselogstreamsModel.GetRelationalDatabaseLogStreamsHeaders,
      body: 'GetRelationalDatabaseLogStreamsRequest',
      response: {
        200: 'GetRelationalDatabaseLogStreamsResult',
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
        description:
          'Returns a list of available log streams for a specific database in Amazon Lightsail.',
        operationId: 'GetRelationalDatabaseLogStreams',
      },
    },
  )
