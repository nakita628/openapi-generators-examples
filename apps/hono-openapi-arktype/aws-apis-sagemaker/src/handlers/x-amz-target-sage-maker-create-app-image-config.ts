import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceInUseSchema,
  CreateAppImageConfigResponseSchema,
  CreateAppImageConfigRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateAppImageConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateAppImageConfig',
  describeRoute({
    operationId: 'CreateAppImageConfig',
    description:
      'Creates a configuration for running a SageMaker image as a KernelGateway app. The configuration specifies the Amazon Elastic File System (EFS) storage volume on the image, and a list of the kernels in the image.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateAppImageConfigResponseSchema) } },
      },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': "'SageMaker.CreateAppImageConfig'",
    }),
  ),
  validator('json', CreateAppImageConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
