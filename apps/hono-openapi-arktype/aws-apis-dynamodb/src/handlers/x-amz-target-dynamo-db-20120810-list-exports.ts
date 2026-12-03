import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'DynamoDB_20120810.ListExports'",
    }),
  ),
  validator('json', ListExportsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
