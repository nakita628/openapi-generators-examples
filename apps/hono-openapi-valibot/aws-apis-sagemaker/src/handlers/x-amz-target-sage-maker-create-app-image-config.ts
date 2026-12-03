import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.CreateAppImageConfig'),
    }),
  ),
  validator('json', CreateAppImageConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
