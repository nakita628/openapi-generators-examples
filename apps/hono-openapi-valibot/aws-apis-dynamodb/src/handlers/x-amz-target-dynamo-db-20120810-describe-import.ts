import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DynamoDB_20120810.DescribeImport'),
    }),
  ),
  validator('json', DescribeImportInputSchema),
  (c) => { throw new Error('Not implemented') },
)
