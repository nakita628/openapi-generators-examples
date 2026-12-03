import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceInUseSchema,
  CreateStudioLifecycleConfigResponseSchema,
  CreateStudioLifecycleConfigRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateStudioLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig',
  describeRoute({
    operationId: 'CreateStudioLifecycleConfig',
    description: 'Creates a new Studio Lifecycle Configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateStudioLifecycleConfigResponseSchema) },
        },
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
      'x-amz-target': z.literal('SageMaker.CreateStudioLifecycleConfig'),
    }),
  ),
  validator('json', CreateStudioLifecycleConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
