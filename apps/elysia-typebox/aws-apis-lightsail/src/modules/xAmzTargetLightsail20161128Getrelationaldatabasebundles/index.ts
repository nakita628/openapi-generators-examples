import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetRelationalDatabaseBundlesRequestSchema,
  GetRelationalDatabaseBundlesResultSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  RelationalDatabaseBundleSchema,
  RelationalDatabaseBundleListSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  FloatSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetrelationaldatabasebundlesModel } from './model'

export const xAmzTargetLightsail20161128Getrelationaldatabasebundles = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetRelationalDatabaseBundlesRequest: GetRelationalDatabaseBundlesRequestSchema,
    GetRelationalDatabaseBundlesResult: GetRelationalDatabaseBundlesResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    RelationalDatabaseBundle: RelationalDatabaseBundleSchema,
    RelationalDatabaseBundleList: RelationalDatabaseBundleListSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetrelationaldatabasebundlesModel.GetRelationalDatabaseBundlesHeaders,
      body: 'GetRelationalDatabaseBundlesRequest',
      response: {
        200: 'GetRelationalDatabaseBundlesResult',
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
          '<p>Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the performance specifications for a database.</p> <p>You can use a bundle ID to create a new database with explicit performance specifications.</p>',
        operationId: 'GetRelationalDatabaseBundles',
      },
    },
  )
