import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeAppResponseSchema,
  DescribeAppRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeApp',
  describeRoute({
    operationId: 'DescribeApp',
    description: 'Describes the app.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAppResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeApp'",
    }),
  ),
  validator('json', DescribeAppRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
