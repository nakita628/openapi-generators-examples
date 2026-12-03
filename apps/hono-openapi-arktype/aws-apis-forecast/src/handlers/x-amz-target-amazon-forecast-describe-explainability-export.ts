import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeExplainabilityExportResponseSchema,
  DescribeExplainabilityExportRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastDescribeExplainabilityExportHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport',
  describeRoute({
    operationId: 'DescribeExplainabilityExport',
    description:
      'Describes an Explainability export created using the <a>CreateExplainabilityExport</a> operation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeExplainabilityExportResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AmazonForecast.DescribeExplainabilityExport'",
    }),
  ),
  validator('json', DescribeExplainabilityExportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
