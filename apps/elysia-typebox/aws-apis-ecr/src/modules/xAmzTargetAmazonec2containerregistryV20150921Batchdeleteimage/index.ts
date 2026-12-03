import { Elysia } from 'elysia'
import {
  BatchDeleteImageRequestSchema,
  BatchDeleteImageResponseSchema,
  ImageDigestSchema,
  ImageFailureSchema,
  ImageFailureCodeSchema,
  ImageFailureListSchema,
  ImageFailureReasonSchema,
  ImageIdentifierSchema,
  ImageIdentifierListSchema,
  ImageTagSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921BatchdeleteimageModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Batchdeleteimage = new Elysia()
  .model({
    BatchDeleteImageRequest: BatchDeleteImageRequestSchema,
    BatchDeleteImageResponse: BatchDeleteImageResponseSchema,
    ImageDigest: ImageDigestSchema,
    ImageFailure: ImageFailureSchema,
    ImageFailureCode: ImageFailureCodeSchema,
    ImageFailureList: ImageFailureListSchema,
    ImageFailureReason: ImageFailureReasonSchema,
    ImageIdentifier: ImageIdentifierSchema,
    ImageIdentifierList: ImageIdentifierListSchema,
    ImageTag: ImageTagSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921BatchdeleteimageModel.BatchDeleteImageHeaders,
      body: 'BatchDeleteImageRequest',
      response: {
        200: 'BatchDeleteImageResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
      },
      detail: {
        tags: [],
        description:
          "<p>Deletes a list of specified images within a repository. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>You can remove a tag from an image by specifying the image's tag in your request. When you remove the last tag from an image, the image is deleted from your repository.</p> <p>You can completely delete an image (and all of its tags) by specifying the image's digest in your request.</p>",
        operationId: 'BatchDeleteImage',
      },
    },
  )
