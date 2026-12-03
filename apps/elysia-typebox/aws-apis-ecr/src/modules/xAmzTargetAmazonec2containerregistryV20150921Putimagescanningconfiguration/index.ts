import { Elysia } from 'elysia'
import {
  ImageScanningConfigurationSchema,
  InvalidParameterExceptionSchema,
  PutImageScanningConfigurationRequestSchema,
  PutImageScanningConfigurationResponseSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ScanOnPushFlagSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921PutimagescanningconfigurationModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Putimagescanningconfiguration =
  new Elysia()
    .model({
      ImageScanningConfiguration: ImageScanningConfigurationSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      PutImageScanningConfigurationRequest: PutImageScanningConfigurationRequestSchema,
      PutImageScanningConfigurationResponse: PutImageScanningConfigurationResponseSchema,
      RegistryId: RegistryIdSchema,
      RepositoryName: RepositoryNameSchema,
      RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
      ScanOnPushFlag: ScanOnPushFlagSchema,
      ServerException: ServerExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAmazonec2containerregistryV20150921PutimagescanningconfigurationModel.PutImageScanningConfigurationHeaders,
        body: 'PutImageScanningConfigurationRequest',
        response: {
          200: 'PutImageScanningConfigurationResponse',
          480: 'ServerException',
          481: 'InvalidParameterException',
          482: 'RepositoryNotFoundException',
          483: 'ValidationException',
        },
        detail: {
          tags: [],
          description:
            '<important> <p>The <code>PutImageScanningConfiguration</code> API is being deprecated, in favor of specifying the image scanning configuration at the registry level. For more information, see <a>PutRegistryScanningConfiguration</a>.</p> </important> <p>Updates the image scanning configuration for the specified repository.</p>',
          operationId: 'PutImageScanningConfiguration',
        },
      },
    )
