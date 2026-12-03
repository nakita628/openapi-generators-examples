import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  DeleteRelationalDatabaseRequestSchema,
  DeleteRelationalDatabaseResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationFailureExceptionSchema,
  OperationListSchema,
  OperationStatusSchema,
  OperationTypeSchema,
  RegionNameSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128DeleterelationaldatabaseModel } from './model'

export const xAmzTargetLightsail20161128Deleterelationaldatabase = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    DeleteRelationalDatabaseRequest: DeleteRelationalDatabaseRequestSchema,
    DeleteRelationalDatabaseResult: DeleteRelationalDatabaseResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    OperationList: OperationListSchema,
    OperationStatus: OperationStatusSchema,
    OperationType: OperationTypeSchema,
    RegionName: RegionNameSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetLightsail20161128DeleterelationaldatabaseModel.DeleteRelationalDatabaseHeaders,
    body: 'DeleteRelationalDatabaseRequest',
    response: {
      200: 'DeleteRelationalDatabaseResult',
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
        '<p>Deletes a database in Amazon Lightsail.</p> <p>The <code>delete relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      operationId: 'DeleteRelationalDatabase',
    },
  })
