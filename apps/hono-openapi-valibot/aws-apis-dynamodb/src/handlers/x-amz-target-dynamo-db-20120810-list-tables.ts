import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  ListTablesOutputSchema,
  ListTablesInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ListTablesHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListTables',
  describeRoute({
    operationId: 'ListTables',
    description:
      'Returns an array of table names associated with the current account and endpoint. The output from <code>ListTables</code> is paginated, with each page returning a maximum of 100 table names.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTablesOutputSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.partial(v.object({ Limit: v.string(), ExclusiveStartTableName: v.string() })),
  ),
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
      'x-amz-target': v.literal('DynamoDB_20120810.ListTables'),
    }),
  ),
  validator('json', ListTablesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
