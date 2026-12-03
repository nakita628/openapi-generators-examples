import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DynamoDB_20120810.ImportTable'),
    }),
  ),
  validator('json', ImportTableInputSchema),
  (c) => { throw new Error('Not implemented') },
)
