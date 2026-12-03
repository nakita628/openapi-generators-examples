import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  ListImportsOutputSchema,
  ListImportsInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ListImportsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListImports',
  describeRoute({
    operationId: 'ListImports',
    description: ' Lists completed imports within the past 90 days. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListImportsOutputSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ PageSize: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('DynamoDB_20120810.ListImports'),
    }),
  ),
  validator('json', ListImportsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
