import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeDataQualityJobDefinitionResponseSchema,
  DescribeDataQualityJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeDataQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition',
  describeRoute({
    operationId: 'DescribeDataQualityJobDefinition',
    description: 'Gets the details of a data quality monitoring job definition.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeDataQualityJobDefinitionResponseSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeDataQualityJobDefinition'),
    }),
  ),
  validator('json', DescribeDataQualityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
