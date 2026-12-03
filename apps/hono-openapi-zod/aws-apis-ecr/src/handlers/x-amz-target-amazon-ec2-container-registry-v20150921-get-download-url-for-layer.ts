import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  GetDownloadUrlForLayerResponseSchema,
  GetDownloadUrlForLayerRequestSchema,
  LayersNotFoundExceptionSchema,
  LayerInaccessibleExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetDownloadUrlForLayerHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
    describeRoute({
      operationId: 'GetDownloadUrlForLayer',
      description:
        '<p>Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only get URLs for image layers that are referenced in an image.</p> <p>When an image is pulled, the GetDownloadUrlForLayer API is called once per image layer that is not already cached.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetDownloadUrlForLayerResponseSchema) },
          },
        },
        '480': {
          description: 'ServerException',
          content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'LayersNotFoundException',
          content: { 'application/json': { schema: resolver(LayersNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'LayerInaccessibleException',
          content: { 'application/json': { schema: resolver(LayerInaccessibleExceptionSchema) } },
        },
        '484': {
          description: 'RepositoryNotFoundException',
          content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer'),
      }),
    ),
    validator('json', GetDownloadUrlForLayerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
