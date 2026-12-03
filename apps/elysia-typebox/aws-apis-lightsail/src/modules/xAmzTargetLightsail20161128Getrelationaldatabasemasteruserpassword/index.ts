import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetRelationalDatabaseMasterUserPasswordRequestSchema,
  GetRelationalDatabaseMasterUserPasswordResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  RelationalDatabasePasswordVersionSchema,
  ResourceNameSchema,
  SensitiveStringSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetrelationaldatabasemasteruserpasswordModel } from './model'

export const xAmzTargetLightsail20161128Getrelationaldatabasemasteruserpassword = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetRelationalDatabaseMasterUserPasswordRequest:
      GetRelationalDatabaseMasterUserPasswordRequestSchema,
    GetRelationalDatabaseMasterUserPasswordResult:
      GetRelationalDatabaseMasterUserPasswordResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    RelationalDatabasePasswordVersion: RelationalDatabasePasswordVersionSchema,
    ResourceName: ResourceNameSchema,
    SensitiveString: SensitiveStringSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetrelationaldatabasemasteruserpasswordModel.GetRelationalDatabaseMasterUserPasswordHeaders,
      body: 'GetRelationalDatabaseMasterUserPasswordRequest',
      response: {
        200: 'GetRelationalDatabaseMasterUserPasswordResult',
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
          '<p>Returns the current, previous, or pending versions of the master user password for a Lightsail database.</p> <p>The <code>GetRelationalDatabaseMasterUserPassword</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName.</p>',
        operationId: 'GetRelationalDatabaseMasterUserPassword',
      },
    },
  )
