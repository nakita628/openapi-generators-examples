import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  DeleteKeyPairRequestSchema,
  DeleteKeyPairResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationFailureExceptionSchema,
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
import { XAmzTargetLightsail20161128DeletekeypairModel } from './model'

export const xAmzTargetLightsail20161128Deletekeypair = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    DeleteKeyPairRequest: DeleteKeyPairRequestSchema,
    DeleteKeyPairResult: DeleteKeyPairResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationFailureException: OperationFailureExceptionSchema,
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
  .post('/#X-Amz-Target=Lightsail_20161128.DeleteKeyPair', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DeletekeypairModel.DeleteKeyPairHeaders,
    body: 'DeleteKeyPairRequest',
    response: {
      200: 'DeleteKeyPairResult',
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
        '<p>Deletes the specified key pair by removing the public key from Amazon Lightsail.</p> <p>You can delete key pairs that were created using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_ImportKeyPair.html">ImportKeyPair</a> and <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateKeyPair.html">CreateKeyPair</a> actions, as well as the Lightsail default key pair. A new default key pair will not be created unless you launch an instance without specifying a custom key pair, or you call the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_DownloadDefaultKeyPair.html">DownloadDefaultKeyPair</a> API. </p> <p>The <code>delete key pair</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>key pair name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      operationId: 'DeleteKeyPair',
    },
  })
