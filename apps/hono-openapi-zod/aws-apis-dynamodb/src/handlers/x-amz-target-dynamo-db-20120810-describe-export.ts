import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  LimitExceededExceptionSchema,
  DescribeExportOutputSchema,
  DescribeExportInputSchema,
  ExportNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeExportHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeExport',
  describeRoute({
    operationId: 'DescribeExport',
    description: 'Describes an existing table export.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeExportOutputSchema) } },
      },
      '480': {
        description: 'ExportNotFoundException',
        content: { 'application/json': { schema: resolver(ExportNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('DynamoDB_20120810.DescribeExport'),
    }),
  ),
  validator('json', DescribeExportInputSchema),
  (c) => { throw new Error('Not implemented') },
)
