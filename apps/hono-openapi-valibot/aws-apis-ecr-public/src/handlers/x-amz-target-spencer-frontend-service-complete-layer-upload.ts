import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  RegistryNotFoundExceptionSchema,
  UnsupportedCommandExceptionSchema,
  CompleteLayerUploadResponseSchema,
  CompleteLayerUploadRequestSchema,
  UploadNotFoundExceptionSchema,
  InvalidLayerExceptionSchema,
  LayerPartTooSmallExceptionSchema,
  LayerAlreadyExistsExceptionSchema,
  EmptyUploadExceptionSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceCompleteLayerUploadHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload',
  describeRoute({
    operationId: 'CompleteLayerUpload',
    description:
      '<p>Informs Amazon ECR that the image layer upload is complete for a specified public registry, repository name, and upload ID. You can optionally provide a <code>sha256</code> digest of the image layer for data validation purposes.</p> <p>When an image is pushed, the CompleteLayerUpload API is called once for each new image layer to verify that the upload is complete.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CompleteLayerUploadResponseSchema) } },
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
        description: 'UploadNotFoundException',
        content: { 'application/json': { schema: resolver(UploadNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'InvalidLayerException',
        content: { 'application/json': { schema: resolver(InvalidLayerExceptionSchema) } },
      },
      '485': {
        description: 'LayerPartTooSmallException',
        content: { 'application/json': { schema: resolver(LayerPartTooSmallExceptionSchema) } },
      },
      '486': {
        description: 'LayerAlreadyExistsException',
        content: { 'application/json': { schema: resolver(LayerAlreadyExistsExceptionSchema) } },
      },
      '487': {
        description: 'EmptyUploadException',
        content: { 'application/json': { schema: resolver(EmptyUploadExceptionSchema) } },
      },
      '488': {
        description: 'RegistryNotFoundException',
        content: { 'application/json': { schema: resolver(RegistryNotFoundExceptionSchema) } },
      },
      '489': {
        description: 'UnsupportedCommandException',
        content: { 'application/json': { schema: resolver(UnsupportedCommandExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SpencerFrontendService.CompleteLayerUpload'),
    }),
  ),
  validator('json', CompleteLayerUploadRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
