import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeArtifactResponseSchema,
  DescribeArtifactRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeArtifact',
  describeRoute({
    operationId: 'DescribeArtifact',
    description: 'Describes an artifact.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeArtifactResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeArtifact'",
    }),
  ),
  validator('json', DescribeArtifactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
