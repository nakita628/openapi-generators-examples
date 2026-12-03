import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.CreateStudioLifecycleConfig'),
    }),
  ),
  validator('json', CreateStudioLifecycleConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
