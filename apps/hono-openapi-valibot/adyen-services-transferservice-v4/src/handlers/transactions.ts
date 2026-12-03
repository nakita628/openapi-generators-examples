import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RestServiceErrorSchema,
  TransactionSchema,
  TransactionSearchResponseSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Get all transactions',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns all the transactions related to a balance account, account holder, or balance platform.\n\nWhen making this request, you must include at least one of the following:\n- `balanceAccountId`\n- `accountHolderId`\n- `balancePlatform`.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next and previous pages when applicable. You can use the links to page through the results.\n\n',
      operationId: 'get-transactions',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(TransactionSearchResponseSchema),
              examples: { success: { $ref: '#/components/examples/get-transactions-success-200' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        balancePlatform: v.optional(v.string()),
        paymentInstrumentId: v.optional(v.string()),
        accountHolderId: v.optional(v.string()),
        balanceAccountId: v.optional(v.string()),
        cursor: v.optional(v.string()),
        createdSince: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        createdUntil: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:id',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Get a transaction',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns a transaction.',
      operationId: 'get-transactions-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(TransactionSchema),
              examples: {
                success: { $ref: '#/components/examples/get-transactions-id-success-200' },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
