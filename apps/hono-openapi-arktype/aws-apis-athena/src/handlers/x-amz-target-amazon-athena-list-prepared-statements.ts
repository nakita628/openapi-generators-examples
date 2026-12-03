import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListPreparedStatementsOutputSchema,
  ListPreparedStatementsInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListPreparedStatementsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListPreparedStatements',
  describeRoute({
    operationId: 'ListPreparedStatements',
    description: 'Lists the prepared statements in the specified workgroup.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPreparedStatementsOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.ListPreparedStatements'",
    }),
  ),
  validator('json', ListPreparedStatementsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
