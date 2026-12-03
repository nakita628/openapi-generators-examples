import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeDataQualityJobDefinition'",
    }),
  ),
  validator('json', DescribeDataQualityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
