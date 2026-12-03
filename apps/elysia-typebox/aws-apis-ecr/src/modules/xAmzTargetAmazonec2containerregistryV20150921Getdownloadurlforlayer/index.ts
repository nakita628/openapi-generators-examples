import { Elysia } from 'elysia'
import {
  GetDownloadUrlForLayerRequestSchema,
  GetDownloadUrlForLayerResponseSchema,
  InvalidParameterExceptionSchema,
  LayerDigestSchema,
  LayerInaccessibleExceptionSchema,
  LayersNotFoundExceptionSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921GetdownloadurlforlayerModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Getdownloadurlforlayer = new Elysia()
  .model({
    GetDownloadUrlForLayerRequest: GetDownloadUrlForLayerRequestSchema,
    GetDownloadUrlForLayerResponse: GetDownloadUrlForLayerResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LayerDigest: LayerDigestSchema,
    LayerInaccessibleException: LayerInaccessibleExceptionSchema,
    LayersNotFoundException: LayersNotFoundExceptionSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    Url: UrlSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921GetdownloadurlforlayerModel.GetDownloadUrlForLayerHeaders,
      body: 'GetDownloadUrlForLayerRequest',
      response: {
        200: 'GetDownloadUrlForLayerResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'LayersNotFoundException',
        483: 'LayerInaccessibleException',
        484: 'RepositoryNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only get URLs for image layers that are referenced in an image.</p> <p>When an image is pulled, the GetDownloadUrlForLayer API is called once per image layer that is not already cached.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
        operationId: 'GetDownloadUrlForLayer',
      },
    },
  )
