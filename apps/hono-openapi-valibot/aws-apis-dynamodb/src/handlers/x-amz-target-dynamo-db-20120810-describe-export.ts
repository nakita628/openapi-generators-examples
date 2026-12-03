import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DynamoDB_20120810.DescribeExport'),
    }),
  ),
  validator('json', DescribeExportInputSchema),
  (c) => { throw new Error('Not implemented') },
)
