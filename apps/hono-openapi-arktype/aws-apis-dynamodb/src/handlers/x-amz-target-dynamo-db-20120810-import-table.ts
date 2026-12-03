import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ImportTableOutputSchema,
  ImportTableInputSchema,
  ImportConflictExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ImportTableHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ImportTable',
  describeRoute({
    operationId: 'ImportTable',
    description: ' Imports table data from an S3 bucket. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ImportTableOutputSchema) } },
      },
      '480': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ImportConflictException',
        content: { 'application/json': { schema: resolver(ImportConflictExceptionSchema) } },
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
      'x-amz-target': "'DynamoDB_20120810.ImportTable'",
    }),
  ),
  validator('json', ImportTableInputSchema),
  (c) => { throw new Error('Not implemented') },
)
