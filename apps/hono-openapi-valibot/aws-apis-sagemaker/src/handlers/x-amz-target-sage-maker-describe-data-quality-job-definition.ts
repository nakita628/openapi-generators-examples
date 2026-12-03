import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeDataQualityJobDefinition'),
    }),
  ),
  validator('json', DescribeDataQualityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
