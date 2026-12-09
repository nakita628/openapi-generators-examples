import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  links: v.array(
                    v.partial(
                      v.object({
                        rel: v.pipe(
                          v.string(),
                          v.description(
                            'The relationship of this link to the current object - self, next, prev page.',
                          ),
                          v.metadata({ examples: ['self'] }),
                        ),
                        href: v.pipe(
                          v.string(),
                          v.description('The URL of the linked page'),
                          v.metadata({
                            examples: [
                              'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                            ],
                          }),
                        ),
                      }),
                    ),
                  ),
                  content: v.array(TransactionSchema),
                }),
              ),
            ),
          },
        },
      },
      '400': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ errors: v.array(ApiErrorV3Schema) }))),
          },
        },
      },
      '401': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ errors: v.array(ApiErrorV3Schema) }))),
          },
        },
      },
      '403': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ errors: v.array(ApiErrorV3Schema) }))),
          },
        },
      },
    },
  }),
  validator(
    'param',
    v.object({
      ican: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The ican of the account to retrieve',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The ican of the account to retrieve'),
      ),
    }),
  ),
  validator(
    'query',
    v.partial(
      v.object({
        limit: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The number of records to return. Defaults to 10 - max is 200.'),
        ),
        dateRangeFrom: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'A millisecond epoch time specifying the date range start date.',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('A millisecond epoch time specifying the date range start date.'),
        ),
        dateRangeTo: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'A millisecond epoch time specifying the date range end date.',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('A millisecond epoch time specifying the date range end date.'),
        ),
        startAfter: v.pipe(
          v.string(),
          v.description(
            'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
