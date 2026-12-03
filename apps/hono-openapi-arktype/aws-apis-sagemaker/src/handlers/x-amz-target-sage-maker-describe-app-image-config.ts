import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeAppImageConfigResponseSchema,
  DescribeAppImageConfigRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeAppImageConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAppImageConfig',
  describeRoute({
    operationId: 'DescribeAppImageConfig',
    description: 'Describes an AppImageConfig.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAppImageConfigResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeAppImageConfig'",
    }),
  ),
  validator('json', DescribeAppImageConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
