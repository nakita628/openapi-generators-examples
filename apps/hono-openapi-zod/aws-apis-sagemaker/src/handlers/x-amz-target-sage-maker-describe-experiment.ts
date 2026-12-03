import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeExperimentResponseSchema,
  DescribeExperimentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeExperiment',
  describeRoute({
    operationId: 'DescribeExperiment',
    description: "Provides a list of an experiment's properties.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeExperimentResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeExperiment'),
    }),
  ),
  validator('json', DescribeExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
