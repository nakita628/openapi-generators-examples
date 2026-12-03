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
  RegistryIdOrAliasSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceBatchdeleteimageModel } from './model'

export const xAmzTargetSpencerfrontendserviceBatchdeleteimage = new Elysia()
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
    RegistryIdOrAlias: RegistryIdOrAliasSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.BatchDeleteImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceBatchdeleteimageModel.BatchDeleteImageHeaders,
    body: 'BatchDeleteImageRequest',
    response: {
      200: 'BatchDeleteImageResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'RepositoryNotFoundException',
      483: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a list of specified images that are within a repository in a public registry. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>You can remove a tag from an image by specifying the image's tag in your request. When you remove the last tag from an image, the image is deleted from your repository.</p> <p>You can completely delete an image (and all of its tags) by specifying the digest of the image in your request.</p>",
      operationId: 'BatchDeleteImage',
    },
  })
