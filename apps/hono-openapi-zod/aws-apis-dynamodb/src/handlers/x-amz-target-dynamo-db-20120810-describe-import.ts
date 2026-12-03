import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DescribeImportOutputSchema,
  DescribeImportInputSchema,
  ImportNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeImportHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeImport',
  describeRoute({
    operationId: 'DescribeImport',
    description: ' Represents the properties of the import. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeImportOutputSchema) } },
      },
      '480': {
        description: 'ImportNotFoundException',
        content: { 'application/json': { schema: resolver(ImportNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('DynamoDB_20120810.DescribeImport'),
    }),
  ),
  validator('json', DescribeImportInputSchema),
  (c) => { throw new Error('Not implemented') },
)
