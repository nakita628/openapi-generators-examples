import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonAthena.ListPreparedStatements'),
    }),
  ),
  validator('json', ListPreparedStatementsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
