import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  RegistryNotFoundExceptionSchema,
  UnsupportedCommandExceptionSchema,
  LimitExceededExceptionSchema,
  PutImageResponseSchema,
  PutImageRequestSchema,
  ImageAlreadyExistsExceptionSchema,
  LayersNotFoundExceptionSchema,
  ReferencedImagesNotFoundExceptionSchema,
  ImageTagAlreadyExistsExceptionSchema,
  ImageDigestDoesNotMatchExceptionSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServicePutImageHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.PutImage',
  describeRoute({
    operationId: 'PutImage',
    description:
      '<p>Creates or updates the image manifest and tags that are associated with an image.</p> <p>When an image is pushed and all new image layers have been uploaded, the PutImage API is called once to create or update the image manifest and the tags that are associated with the image.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutImageResponseSchema) } },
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
        description: 'RepositoryNotFoundException',
        content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ImageAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ImageAlreadyExistsExceptionSchema) } },
      },
      '484': {
        description: 'LayersNotFoundException',
        content: { 'application/json': { schema: resolver(LayersNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'ReferencedImagesNotFoundException',
        content: {
          'application/json': { schema: resolver(ReferencedImagesNotFoundExceptionSchema) },
        },
      },
      '486': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '487': {
        description: 'ImageTagAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ImageTagAlreadyExistsExceptionSchema) } },
      },
      '488': {
        description: 'ImageDigestDoesNotMatchException',
        content: {
          'application/json': { schema: resolver(ImageDigestDoesNotMatchExceptionSchema) },
        },
      },
      '489': {
        description: 'RegistryNotFoundException',
        content: { 'application/json': { schema: resolver(RegistryNotFoundExceptionSchema) } },
      },
      '490': {
        description: 'UnsupportedCommandException',
        content: { 'application/json': { schema: resolver(UnsupportedCommandExceptionSchema) } },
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
      'x-amz-target': z.literal('SpencerFrontendService.PutImage'),
    }),
  ),
  validator('json', PutImageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
