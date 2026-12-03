import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DynamoDB_20120810.ImportTable'),
    }),
  ),
  validator('json', ImportTableInputSchema),
  (c) => { throw new Error('Not implemented') },
)
