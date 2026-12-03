import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonForecast.DescribeExplainabilityExport'),
    }),
  ),
  validator('json', DescribeExplainabilityExportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
