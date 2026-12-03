import { Elysia } from 'elysia'
import {
  BatchGetImageRequestSchema,
  BatchGetImageResponseSchema,
  ImageSchema,
  ImageDigestSchema,
  ImageFailureSchema,
  ImageFailureCodeSchema,
  ImageFailureListSchema,
  ImageFailureReasonSchema,
  ImageIdentifierSchema,
  ImageIdentifierListSchema,
  ImageListSchema,
  ImageManifestSchema,
  ImageTagSchema,
  InvalidParameterExceptionSchema,
  MediaTypeSchema,
  MediaTypeListSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921BatchgetimageModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Batchgetimage = new Elysia()
  .model({
    BatchGetImageRequest: BatchGetImageRequestSchema,
    BatchGetImageResponse: BatchGetImageResponseSchema,
    Image: ImageSchema,
    ImageDigest: ImageDigestSchema,
    ImageFailure: ImageFailureSchema,
    ImageFailureCode: ImageFailureCodeSchema,
    ImageFailureList: ImageFailureListSchema,
    ImageFailureReason: ImageFailureReasonSchema,
    ImageIdentifier: ImageIdentifierSchema,
    ImageIdentifierList: ImageIdentifierListSchema,
    ImageList: ImageListSchema,
    ImageManifest: ImageManifestSchema,
    ImageTag: ImageTagSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MediaType: MediaTypeSchema,
    MediaTypeList: MediaTypeListSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAmazonec2containerregistryV20150921BatchgetimageModel.BatchGetImageHeaders,
      body: 'BatchGetImageRequest',
      response: {
        200: 'BatchGetImageResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets detailed information for an image. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>When an image is pulled, the BatchGetImage API is called once to retrieve the image manifest.</p>',
        operationId: 'BatchGetImage',
      },
    },
  )
