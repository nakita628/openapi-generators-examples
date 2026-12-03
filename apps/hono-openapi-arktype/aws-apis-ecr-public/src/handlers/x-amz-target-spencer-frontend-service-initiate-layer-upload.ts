import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  RegistryNotFoundExceptionSchema,
  UnsupportedCommandExceptionSchema,
  InitiateLayerUploadResponseSchema,
  InitiateLayerUploadRequestSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceInitiateLayerUploadHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload',
  describeRoute({
    operationId: 'InitiateLayerUpload',
    description:
      "<p>Notifies Amazon ECR that you intend to upload an image layer.</p> <p>When an image is pushed, the InitiateLayerUpload API is called once for each image layer that hasn't already been uploaded. Whether an image layer uploads is determined by the BatchCheckLayerAvailability API action.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(InitiateLayerUploadResponseSchema) } },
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
        description: 'RegistryNotFoundException',
        content: { 'application/json': { schema: resolver(RegistryNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedCommandException',
        content: { 'application/json': { schema: resolver(UnsupportedCommandExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.InitiateLayerUpload'",
    }),
  ),
  validator('json', InitiateLayerUploadRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
