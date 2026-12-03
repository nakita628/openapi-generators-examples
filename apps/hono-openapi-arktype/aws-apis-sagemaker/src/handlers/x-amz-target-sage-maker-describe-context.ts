import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeContextResponseSchema,
  DescribeContextRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeContextHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeContext',
  describeRoute({
    operationId: 'DescribeContext',
    description: 'Describes a context.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeContextResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeContext'",
    }),
  ),
  validator('json', DescribeContextRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
