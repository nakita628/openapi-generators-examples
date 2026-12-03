import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetRelationalDatabaseParametersRequestSchema,
  GetRelationalDatabaseParametersResultSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  RelationalDatabaseParameterSchema,
  RelationalDatabaseParameterListSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetrelationaldatabaseparametersModel } from './model'

export const xAmzTargetLightsail20161128Getrelationaldatabaseparameters = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetRelationalDatabaseParametersRequest: GetRelationalDatabaseParametersRequestSchema,
    GetRelationalDatabaseParametersResult: GetRelationalDatabaseParametersResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    RelationalDatabaseParameter: RelationalDatabaseParameterSchema,
    RelationalDatabaseParameterList: RelationalDatabaseParameterListSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetrelationaldatabaseparametersModel.GetRelationalDatabaseParametersHeaders,
      body: 'GetRelationalDatabaseParametersRequest',
      response: {
        200: 'GetRelationalDatabaseParametersResult',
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
          '<p>Returns all of the runtime parameters offered by the underlying database software, or engine, for a specific database in Amazon Lightsail.</p> <p>In addition to the parameter names and values, this operation returns other information about each parameter. This information includes whether changes require a reboot, whether the parameter is modifiable, the allowed values, and the data types.</p>',
        operationId: 'GetRelationalDatabaseParameters',
      },
    },
  )
