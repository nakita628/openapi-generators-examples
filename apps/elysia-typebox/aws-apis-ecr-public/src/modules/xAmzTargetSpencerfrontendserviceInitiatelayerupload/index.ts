import { Elysia } from 'elysia'
import {
  InitiateLayerUploadRequestSchema,
  InitiateLayerUploadResponseSchema,
  InvalidParameterExceptionSchema,
  PartSizeSchema,
  RegistryIdOrAliasSchema,
  RegistryNotFoundExceptionSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  UploadIdSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceInitiatelayeruploadModel } from './model'

export const xAmzTargetSpencerfrontendserviceInitiatelayerupload = new Elysia()
  .model({
    InitiateLayerUploadRequest: InitiateLayerUploadRequestSchema,
    InitiateLayerUploadResponse: InitiateLayerUploadResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    PartSize: PartSizeSchema,
    RegistryIdOrAlias: RegistryIdOrAliasSchema,
    RegistryNotFoundException: RegistryNotFoundExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
    UploadId: UploadIdSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceInitiatelayeruploadModel.InitiateLayerUploadHeaders,
    body: 'InitiateLayerUploadRequest',
    response: {
      200: 'InitiateLayerUploadResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'RepositoryNotFoundException',
      483: 'RegistryNotFoundException',
      484: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description:
        "<p>Notifies Amazon ECR that you intend to upload an image layer.</p> <p>When an image is pushed, the InitiateLayerUpload API is called once for each image layer that hasn't already been uploaded. Whether an image layer uploads is determined by the BatchCheckLayerAvailability API action.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>",
      operationId: 'InitiateLayerUpload',
    },
  })
