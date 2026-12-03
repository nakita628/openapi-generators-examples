import { Elysia } from 'elysia'
import {
  InitiateLayerUploadRequestSchema,
  InitiateLayerUploadResponseSchema,
  InvalidParameterExceptionSchema,
  KmsExceptionSchema,
  PartSizeSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UploadIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921InitiatelayeruploadModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Initiatelayerupload = new Elysia()
  .model({
    InitiateLayerUploadRequest: InitiateLayerUploadRequestSchema,
    InitiateLayerUploadResponse: InitiateLayerUploadResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsException: KmsExceptionSchema,
    PartSize: PartSizeSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UploadId: UploadIdSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921InitiatelayeruploadModel.InitiateLayerUploadHeaders,
      body: 'InitiateLayerUploadRequest',
      response: {
        200: 'InitiateLayerUploadResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'KmsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Notifies Amazon ECR that you intend to upload an image layer.</p> <p>When an image is pushed, the InitiateLayerUpload API is called once per image layer that has not already been uploaded. Whether or not an image layer has been uploaded is determined by the BatchCheckLayerAvailability API action.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
        operationId: 'InitiateLayerUpload',
      },
    },
  )
