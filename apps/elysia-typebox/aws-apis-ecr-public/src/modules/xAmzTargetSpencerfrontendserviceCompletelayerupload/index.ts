import { Elysia } from 'elysia'
import {
  CompleteLayerUploadRequestSchema,
  CompleteLayerUploadResponseSchema,
  EmptyUploadExceptionSchema,
  InvalidLayerExceptionSchema,
  InvalidParameterExceptionSchema,
  LayerAlreadyExistsExceptionSchema,
  LayerDigestSchema,
  LayerDigestListSchema,
  LayerPartTooSmallExceptionSchema,
  RegistryIdSchema,
  RegistryIdOrAliasSchema,
  RegistryNotFoundExceptionSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  UploadIdSchema,
  UploadNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceCompletelayeruploadModel } from './model'

export const xAmzTargetSpencerfrontendserviceCompletelayerupload = new Elysia()
  .model({
    CompleteLayerUploadRequest: CompleteLayerUploadRequestSchema,
    CompleteLayerUploadResponse: CompleteLayerUploadResponseSchema,
    EmptyUploadException: EmptyUploadExceptionSchema,
    InvalidLayerException: InvalidLayerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LayerAlreadyExistsException: LayerAlreadyExistsExceptionSchema,
    LayerDigest: LayerDigestSchema,
    LayerDigestList: LayerDigestListSchema,
    LayerPartTooSmallException: LayerPartTooSmallExceptionSchema,
    RegistryId: RegistryIdSchema,
    RegistryIdOrAlias: RegistryIdOrAliasSchema,
    RegistryNotFoundException: RegistryNotFoundExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
    UploadId: UploadIdSchema,
    UploadNotFoundException: UploadNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceCompletelayeruploadModel.CompleteLayerUploadHeaders,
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
      488: 'RegistryNotFoundException',
      489: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description:
        '<p>Informs Amazon ECR that the image layer upload is complete for a specified public registry, repository name, and upload ID. You can optionally provide a <code>sha256</code> digest of the image layer for data validation purposes.</p> <p>When an image is pushed, the CompleteLayerUpload API is called once for each new image layer to verify that the upload is complete.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      operationId: 'CompleteLayerUpload',
    },
  })
