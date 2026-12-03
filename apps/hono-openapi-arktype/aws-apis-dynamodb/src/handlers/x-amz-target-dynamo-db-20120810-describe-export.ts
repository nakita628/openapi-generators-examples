import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeExport'",
    }),
  ),
  validator('json', DescribeExportInputSchema),
  (c) => { throw new Error('Not implemented') },
)
