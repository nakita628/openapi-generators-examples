import { Elysia } from 'elysia'
import {
  InvalidLayerPartExceptionSchema,
  InvalidParameterExceptionSchema,
  LayerPartBlobSchema,
  LimitExceededExceptionSchema,
  PartSizeSchema,
  RegistryIdSchema,
  RegistryIdOrAliasSchema,
  RegistryNotFoundExceptionSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  UploadIdSchema,
  UploadLayerPartRequestSchema,
  UploadLayerPartResponseSchema,
  UploadNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceUploadlayerpartModel } from './model'

export const xAmzTargetSpencerfrontendserviceUploadlayerpart = new Elysia()
  .model({
    InvalidLayerPartException: InvalidLayerPartExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LayerPartBlob: LayerPartBlobSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PartSize: PartSizeSchema,
    RegistryId: RegistryIdSchema,
    RegistryIdOrAlias: RegistryIdOrAliasSchema,
    RegistryNotFoundException: RegistryNotFoundExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
    UploadId: UploadIdSchema,
    UploadLayerPartRequest: UploadLayerPartRequestSchema,
    UploadLayerPartResponse: UploadLayerPartResponseSchema,
    UploadNotFoundException: UploadNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.UploadLayerPart', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceUploadlayerpartModel.UploadLayerPartHeaders,
    body: 'UploadLayerPartRequest',
    response: {
      200: 'UploadLayerPartResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'InvalidLayerPartException',
      483: 'RepositoryNotFoundException',
      484: 'UploadNotFoundException',
      485: 'LimitExceededException',
      486: 'RegistryNotFoundException',
      487: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description:
        '<p>Uploads an image layer part to Amazon ECR.</p> <p>When an image is pushed, each new image layer is uploaded in parts. The maximum size of each image layer part can be 20971520 bytes (about 20MB). The UploadLayerPart API is called once for each new image layer part.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      operationId: 'UploadLayerPart',
    },
  })
