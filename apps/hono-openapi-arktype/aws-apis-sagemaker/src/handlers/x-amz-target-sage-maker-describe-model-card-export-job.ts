import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeModelCardExportJobResponseSchema,
  DescribeModelCardExportJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelCardExportJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelCardExportJob',
  describeRoute({
    operationId: 'DescribeModelCardExportJob',
    description: 'Describes an Amazon SageMaker Model Card export job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeModelCardExportJobResponseSchema) },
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
      'x-amz-target': "'SageMaker.DescribeModelCardExportJob'",
    }),
  ),
  validator('json', DescribeModelCardExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
