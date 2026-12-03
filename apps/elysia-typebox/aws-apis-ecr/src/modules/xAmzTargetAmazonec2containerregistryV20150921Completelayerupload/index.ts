import { Elysia } from 'elysia'
import {
  CompleteLayerUploadRequestSchema,
  CompleteLayerUploadResponseSchema,
  EmptyUploadExceptionSchema,
  InvalidLayerExceptionSchema,
  InvalidParameterExceptionSchema,
  KmsExceptionSchema,
  LayerAlreadyExistsExceptionSchema,
  LayerDigestSchema,
  LayerDigestListSchema,
  LayerPartTooSmallExceptionSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UploadIdSchema,
  UploadNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921CompletelayeruploadModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Completelayerupload = new Elysia()
  .model({
    CompleteLayerUploadRequest: CompleteLayerUploadRequestSchema,
    CompleteLayerUploadResponse: CompleteLayerUploadResponseSchema,
    EmptyUploadException: EmptyUploadExceptionSchema,
    InvalidLayerException: InvalidLayerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsException: KmsExceptionSchema,
    LayerAlreadyExistsException: LayerAlreadyExistsExceptionSchema,
    LayerDigest: LayerDigestSchema,
    LayerDigestList: LayerDigestListSchema,
    LayerPartTooSmallException: LayerPartTooSmallExceptionSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UploadId: UploadIdSchema,
    UploadNotFoundException: UploadNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921CompletelayeruploadModel.CompleteLayerUploadHeaders,
      body: 'CompleteLayerUploadRequest',
      response: {
        200: 'CompleteLayerUploadResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'UploadNotFoundException',
        484: 'InvalidLayerException',
        485: 'LayerPartTooSmallException',
        486: 'LayerAlreadyExistsException',
        487: 'EmptyUploadException',
        488: 'KmsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Informs Amazon ECR that the image layer upload has completed for a specified registry, repository name, and upload ID. You can optionally provide a <code>sha256</code> digest of the image layer for data validation purposes.</p> <p>When an image is pushed, the CompleteLayerUpload API is called once per each new image layer to verify that the upload has completed.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
        operationId: 'CompleteLayerUpload',
      },
    },
  )
