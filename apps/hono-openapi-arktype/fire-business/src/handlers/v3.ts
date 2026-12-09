import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TransactionSchema, ApiErrorV3Schema } from '../components'

export const v3Handler = new Hono().get(
  '/v3/accounts/:ican/transactions',
  describeRoute({
    summary: 'List transactions for an account',
    description:
      'This endpoint will retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages. You will need to enable PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS to use this endpoint.\n',
    tags: ['Transactions'],
    operationId: 'getTransactionsByAccountIdv3',
    responses: {
      '200': {
        description: 'An array of transaction objects for the account with a count (`total`).',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'links?': type(
                  type({
                    'rel?': type('string').describe(
                      'The relationship of this link to the current object - self, next, prev page.',
                    ),
                    'href?': type('string').describe('The URL of the linked page'),
                  }),
                ).array(),
                'content?': type(TransactionSchema).array(),
              }),
            ),
          },
        },
      },
      '400': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(type({ 'errors?': type(ApiErrorV3Schema).array() })),
          },
        },
      },
      '401': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(type({ 'errors?': type(ApiErrorV3Schema).array() })),
          },
        },
      },
      '403': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(type({ 'errors?': type(ApiErrorV3Schema).array() })),
          },
        },
      },
    },
  }),
  validator(
    'param',
    type({
      ican: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ican of the account to retrieve'),
    }),
  ),
  validator(
    'query',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return. Defaults to 10 - max is 200.'),
      'dateRangeFrom?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('A millisecond epoch time specifying the date range start date.'),
      'dateRangeTo?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('A millisecond epoch time specifying the date range end date.'),
      'startAfter?': type('string').describe(
        'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
