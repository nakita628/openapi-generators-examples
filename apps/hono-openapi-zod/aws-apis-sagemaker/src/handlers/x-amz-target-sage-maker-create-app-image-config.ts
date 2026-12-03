import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.CreateAppImageConfig'),
    }),
  ),
  validator('json', CreateAppImageConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
