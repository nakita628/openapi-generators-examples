import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreationTimestampSchema,
  DeleteRepositoryRequestSchema,
  DeleteRepositoryResponseSchema,
  EncryptionConfigurationSchema,
  EncryptionTypeSchema,
  ForceFlagSchema,
  ImageScanningConfigurationSchema,
  ImageTagMutabilitySchema,
  InvalidParameterExceptionSchema,
  KmsExceptionSchema,
  KmsKeySchema,
  RegistryIdSchema,
  RepositorySchema,
  RepositoryNameSchema,
  RepositoryNotEmptyExceptionSchema,
  RepositoryNotFoundExceptionSchema,
  ScanOnPushFlagSchema,
  ServerExceptionSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921DeleterepositoryModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Deleterepository = new Elysia()
  .model({
    Arn: ArnSchema,
    CreationTimestamp: CreationTimestampSchema,
    DeleteRepositoryRequest: DeleteRepositoryRequestSchema,
    DeleteRepositoryResponse: DeleteRepositoryResponseSchema,
    EncryptionConfiguration: EncryptionConfigurationSchema,
    EncryptionType: EncryptionTypeSchema,
    ForceFlag: ForceFlagSchema,
    ImageScanningConfiguration: ImageScanningConfigurationSchema,
    ImageTagMutability: ImageTagMutabilitySchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsException: KmsExceptionSchema,
    KmsKey: KmsKeySchema,
    RegistryId: RegistryIdSchema,
    Repository: RepositorySchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotEmptyException: RepositoryNotEmptyExceptionSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ScanOnPushFlag: ScanOnPushFlagSchema,
    ServerException: ServerExceptionSchema,
    Url: UrlSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921DeleterepositoryModel.DeleteRepositoryHeaders,
      body: 'DeleteRepositoryRequest',
      response: {
        200: 'DeleteRepositoryResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'RepositoryNotEmptyException',
        484: 'KmsException',
      },
      detail: {
        tags: [],
        description:
          'Deletes a repository. If the repository contains images, you must either delete all images in the repository or use the <code>force</code> option to delete the repository.',
        operationId: 'DeleteRepository',
      },
    },
  )
