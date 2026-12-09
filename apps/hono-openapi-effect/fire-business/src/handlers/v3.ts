import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  links: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        rel: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The relationship of this link to the current object - self, next, prev page.',
                            jsonSchemaExamples: ['self'],
                          }),
                        ),
                        href: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The URL of the linked page',
                            jsonSchemaExamples: [
                              'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                            ],
                          }),
                        ),
                      }),
                    ),
                  ),
                  content: Schema.optionalKey(Schema.Array(TransactionSchema)),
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
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ApiErrorV3Schema)) }),
              ),
            ),
          },
        },
      },
      '401': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ApiErrorV3Schema)) }),
              ),
            ),
          },
        },
      },
      '403': {
        description:
          'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ApiErrorV3Schema)) }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ican: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The ican of the account to retrieve' }),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'The number of records to return. Defaults to 10 - max is 200.',
          }),
        ),
        dateRangeFrom: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range start date.',
          }),
        ),
        dateRangeTo: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range end date.',
          }),
        ),
        startAfter: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
