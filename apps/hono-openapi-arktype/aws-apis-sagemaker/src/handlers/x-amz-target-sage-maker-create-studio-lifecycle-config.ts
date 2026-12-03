import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreateStudioLifecycleConfig'",
    }),
  ),
  validator('json', CreateStudioLifecycleConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
