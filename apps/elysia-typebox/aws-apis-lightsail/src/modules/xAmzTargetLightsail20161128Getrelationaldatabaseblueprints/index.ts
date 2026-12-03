import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetRelationalDatabaseBlueprintsRequestSchema,
  GetRelationalDatabaseBlueprintsResultSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  RelationalDatabaseBlueprintSchema,
  RelationalDatabaseBlueprintListSchema,
  RelationalDatabaseEngineSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetrelationaldatabaseblueprintsModel } from './model'

export const xAmzTargetLightsail20161128Getrelationaldatabaseblueprints = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetRelationalDatabaseBlueprintsRequest: GetRelationalDatabaseBlueprintsRequestSchema,
    GetRelationalDatabaseBlueprintsResult: GetRelationalDatabaseBlueprintsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    RelationalDatabaseBlueprint: RelationalDatabaseBlueprintSchema,
    RelationalDatabaseBlueprintList: RelationalDatabaseBlueprintListSchema,
    RelationalDatabaseEngine: RelationalDatabaseEngineSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetrelationaldatabaseblueprintsModel.GetRelationalDatabaseBlueprintsHeaders,
      body: 'GetRelationalDatabaseBlueprintsRequest',
      response: {
        200: 'GetRelationalDatabaseBlueprintsResult',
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
          '<p>Returns a list of available database blueprints in Amazon Lightsail. A blueprint describes the major engine version of a database.</p> <p>You can use a blueprint ID to create a new database that runs a specific database engine.</p>',
        operationId: 'GetRelationalDatabaseBlueprints',
      },
    },
  )
