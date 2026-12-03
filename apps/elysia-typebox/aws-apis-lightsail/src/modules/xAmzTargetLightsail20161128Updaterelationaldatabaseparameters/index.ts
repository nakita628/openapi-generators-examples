import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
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
  RelationalDatabaseParameterSchema,
  RelationalDatabaseParameterListSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  UpdateRelationalDatabaseParametersRequestSchema,
  UpdateRelationalDatabaseParametersResultSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128UpdaterelationaldatabaseparametersModel } from './model'

export const xAmzTargetLightsail20161128Updaterelationaldatabaseparameters = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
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
    RelationalDatabaseParameter: RelationalDatabaseParameterSchema,
    RelationalDatabaseParameterList: RelationalDatabaseParameterListSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    UpdateRelationalDatabaseParametersRequest: UpdateRelationalDatabaseParametersRequestSchema,
    UpdateRelationalDatabaseParametersResult: UpdateRelationalDatabaseParametersResultSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128UpdaterelationaldatabaseparametersModel.UpdateRelationalDatabaseParametersHeaders,
      body: 'UpdateRelationalDatabaseParametersRequest',
      response: {
        200: 'UpdateRelationalDatabaseParametersResult',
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
          '<p>Allows the update of one or more parameters of a database in Amazon Lightsail.</p> <p>Parameter updates don\'t cause outages; therefore, their application is not subject to the preferred maintenance window. However, there are two ways in which parameter updates are applied: <code>dynamic</code> or <code>pending-reboot</code>. Parameters marked with a <code>dynamic</code> apply type are applied immediately. Parameters marked with a <code>pending-reboot</code> apply type are applied only after the database is rebooted using the <code>reboot relational database</code> operation.</p> <p>The <code>update relational database parameters</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
        operationId: 'UpdateRelationalDatabaseParameters',
      },
    },
  )
