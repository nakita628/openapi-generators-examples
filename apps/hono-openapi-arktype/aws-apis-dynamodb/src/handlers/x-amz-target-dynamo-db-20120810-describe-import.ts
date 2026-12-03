import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeImport'",
    }),
  ),
  validator('json', DescribeImportInputSchema),
  (c) => { throw new Error('Not implemented') },
)
