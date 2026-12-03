import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'PageSize?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'DynamoDB_20120810.ListImports'",
    }),
  ),
  validator('json', ListImportsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
