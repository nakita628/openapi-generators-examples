import { Elysia } from 'elysia'
import {
  ImageDigestSchema,
  ImageIdentifierSchema,
  ImageNotFoundExceptionSchema,
  ImageScanStatusSchema,
  ImageTagSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ScanStatusSchema,
  ScanStatusDescriptionSchema,
  ServerExceptionSchema,
  StartImageScanRequestSchema,
  StartImageScanResponseSchema,
  UnsupportedImageTypeExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921StartimagescanModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Startimagescan = new Elysia()
  .model({
    ImageDigest: ImageDigestSchema,
    ImageIdentifier: ImageIdentifierSchema,
    ImageNotFoundException: ImageNotFoundExceptionSchema,
    ImageScanStatus: ImageScanStatusSchema,
    ImageTag: ImageTagSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ScanStatus: ScanStatusSchema,
    ScanStatusDescription: ScanStatusDescriptionSchema,
    ServerException: ServerExceptionSchema,
    StartImageScanRequest: StartImageScanRequestSchema,
    StartImageScanResponse: StartImageScanResponseSchema,
    UnsupportedImageTypeException: UnsupportedImageTypeExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921StartimagescanModel.StartImageScanHeaders,
      body: 'StartImageScanRequest',
      response: {
        200: 'StartImageScanResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'UnsupportedImageTypeException',
        483: 'LimitExceededException',
        484: 'RepositoryNotFoundException',
        485: 'ImageNotFoundException',
        486: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          'Starts an image vulnerability scan. An image scan can only be started once per 24 hours on an individual image. This limit includes if an image was scanned on initial push. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html">Image scanning</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
        operationId: 'StartImageScan',
      },
    },
  )
