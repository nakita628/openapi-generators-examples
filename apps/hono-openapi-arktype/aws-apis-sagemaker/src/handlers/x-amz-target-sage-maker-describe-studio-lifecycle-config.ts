import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeStudioLifecycleConfigResponseSchema,
  DescribeStudioLifecycleConfigRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeStudioLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
  describeRoute({
    operationId: 'DescribeStudioLifecycleConfig',
    description: 'Describes the Studio Lifecycle Configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeStudioLifecycleConfigResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeStudioLifecycleConfig'",
    }),
  ),
  validator('json', DescribeStudioLifecycleConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
