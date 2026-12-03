import { Elysia } from 'elysia'
import {
  InvalidLayerPartExceptionSchema,
  InvalidParameterExceptionSchema,
  KmsExceptionSchema,
  LayerPartBlobSchema,
  LimitExceededExceptionSchema,
  PartSizeSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UploadIdSchema,
  UploadLayerPartRequestSchema,
  UploadLayerPartResponseSchema,
  UploadNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921UploadlayerpartModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Uploadlayerpart = new Elysia()
  .model({
    InvalidLayerPartException: InvalidLayerPartExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsException: KmsExceptionSchema,
    LayerPartBlob: LayerPartBlobSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PartSize: PartSizeSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UploadId: UploadIdSchema,
    UploadLayerPartRequest: UploadLayerPartRequestSchema,
    UploadLayerPartResponse: UploadLayerPartResponseSchema,
    UploadNotFoundException: UploadNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.UploadLayerPart',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921UploadlayerpartModel.UploadLayerPartHeaders,
      body: 'UploadLayerPartRequest',
      response: {
        200: 'UploadLayerPartResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'InvalidLayerPartException',
        483: 'RepositoryNotFoundException',
        484: 'UploadNotFoundException',
        485: 'LimitExceededException',
        486: 'KmsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Uploads an image layer part to Amazon ECR.</p> <p>When an image is pushed, each new image layer is uploaded in parts. The maximum size of each image layer part can be 20971520 bytes (or about 20MB). The UploadLayerPart API is called once per each new image layer part.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
        operationId: 'UploadLayerPart',
      },
    },
  )
