import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  LimitExceededExceptionSchema,
  ListExportsOutputSchema,
  ListExportsInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ListExportsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListExports',
  describeRoute({
    operationId: 'ListExports',
    description: 'Lists completed exports within the past 90 days.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListExportsOutputSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('DynamoDB_20120810.ListExports'),
    }),
  ),
  validator('json', ListExportsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
