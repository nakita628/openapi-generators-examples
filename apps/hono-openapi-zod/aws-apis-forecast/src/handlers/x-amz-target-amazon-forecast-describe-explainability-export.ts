import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonForecast.DescribeExplainabilityExport'),
    }),
  ),
  validator('json', DescribeExplainabilityExportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
