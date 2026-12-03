import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccountTypeEnumSchema,
  GetAccountResponseSchema,
  ListAccountsResponseSchema,
  ListTransactionsResponseSchema,
  OwnershipTypeEnumSchema,
  TransactionStatusEnumSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description:
        'Retrieve a paginated list of all accounts for the currently\nauthenticated user. The returned list is paginated and can be scrolled\nby following the `prev` and `next` links where present.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAccountsResponseSchema)),
            },
          },
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:5PnWS0GVxCU0O1Oz' },
              pathParameters: {},
              payload: null,
              queryParameters: { 'page[size]': 1 },
            },
            response: {
              data: [
                {
                  attributes: {
                    accountType: 'TRANSACTIONAL',
                    balance: { currencyCode: 'AUD', value: '1.00', valueInBaseUnits: 100 },
                    createdAt: '2022-01-13T14:50:14+11:00',
                    displayName: 'Spending',
                    ownershipType: 'INDIVIDUAL',
                  },
                  id: '26d88ec4-78d0-443c-a71f-48bcbf1d7a8e',
                  links: {
                    self: 'https://api.up.com.au/api/v1/accounts/26d88ec4-78d0-443c-a71f-48bcbf1d7a8e',
                  },
                  relationships: {
                    transactions: {
                      links: {
                        related:
                          'https://api.up.com.au/api/v1/accounts/26d88ec4-78d0-443c-a71f-48bcbf1d7a8e/transactions',
                      },
                    },
                  },
                  type: 'accounts',
                },
              ],
              links: {
                next: 'https://api.up.com.au/api/v1/accounts?page%5Bafter%5D=WyIyMDIyLTAxLTEzVDAzOjUwOjE0LjUzNzk0NzAwMFoiLCIyNmQ4OGVjNC03OGQwLTQ0M2MtYTcxZi00OGJjYmYxZDdhOGUiXQ%3D%3D&page%5Bsize%5D=1',
                prev: null,
              },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'List accounts',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'filter[accountType]': Schema.optionalKey(AccountTypeEnumSchema),
          'filter[ownershipType]': Schema.optionalKey(OwnershipTypeEnumSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/transactions',
    describeRoute({
      description:
        'Retrieve a list of all transactions for a specific account. The returned\nlist is [paginated](#pagination) and can be scrolled by following the\n`next` and `prev` links where present. To narrow the results to a\nspecific date range pass one or both of `filter[since]` and\n`filter[until]` in the query string. These filter parameters\n**should not** be used for pagination. Results are ordered newest first\nto oldest last.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTransactionsResponseSchema)),
            },
          },
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:p5OsA0UQU85Tto4g' },
              pathParameters: { accountId: '654cd41a-6f6d-4c2f-a1dd-5ad42c5ea175' },
              payload: null,
              queryParameters: {
                'filter[category]': 'good-life',
                'filter[status]': 'HELD',
                'page[size]': 1,
              },
            },
            response: {
              data: [
                {
                  attributes: {
                    amount: { currencyCode: 'AUD', value: '-11.95', valueInBaseUnits: -1195 },
                    cashback: null,
                    createdAt: '2022-01-10T10:41:42+11:00',
                    description: 'Spotify',
                    foreignAmount: null,
                    holdInfo: {
                      amount: { currencyCode: 'AUD', value: '-11.95', valueInBaseUnits: -1195 },
                      foreignAmount: null,
                    },
                    isCategorizable: true,
                    message: null,
                    rawText: 'Spotify 0123456789',
                    roundUp: null,
                    settledAt: null,
                    status: 'HELD',
                  },
                  id: 'd3726667-719e-4202-b889-cee39dfedb70',
                  links: {
                    self: 'https://api.up.com.au/api/v1/transactions/d3726667-719e-4202-b889-cee39dfedb70',
                  },
                  relationships: {
                    account: {
                      data: { id: '654cd41a-6f6d-4c2f-a1dd-5ad42c5ea175', type: 'accounts' },
                      links: {
                        related:
                          'https://api.up.com.au/api/v1/accounts/654cd41a-6f6d-4c2f-a1dd-5ad42c5ea175',
                      },
                    },
                    category: {
                      data: { id: 'tv-and-music', type: 'categories' },
                      links: {
                        related: 'https://api.up.com.au/api/v1/categories/tv-and-music',
                        self: 'https://api.up.com.au/api/v1/transactions/d3726667-719e-4202-b889-cee39dfedb70/relationships/category',
                      },
                    },
                    parentCategory: {
                      data: { id: 'good-life', type: 'categories' },
                      links: { related: 'https://api.up.com.au/api/v1/categories/good-life' },
                    },
                    tags: {
                      data: [],
                      links: {
                        self: 'https://api.up.com.au/api/v1/transactions/d3726667-719e-4202-b889-cee39dfedb70/relationships/tags',
                      },
                    },
                    transferAccount: { data: null },
                  },
                  type: 'transactions',
                },
              ],
              links: { next: null, prev: null },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'List transactions by account',
      tags: ['Transactions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[size]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'filter[status]': Schema.optionalKey(TransactionStatusEnumSchema),
          'filter[since]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'filter[until]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'filter[category]': Schema.optionalKey(Schema.String),
          'filter[tag]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id',
    describeRoute({
      description: 'Retrieve a specific account by providing its unique identifier.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAccountResponseSchema)),
            },
          },
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:DpnDo3VeOQrhTq13' },
              pathParameters: { id: 'c2b6547c-6189-42b8-bd63-3993761825a0' },
              payload: null,
              queryParameters: {},
            },
            response: {
              data: {
                attributes: {
                  accountType: 'SAVER',
                  balance: { currencyCode: 'AUD', value: '125.36', valueInBaseUnits: 12536 },
                  createdAt: '2022-01-13T14:50:15+11:00',
                  displayName: '🐷 Savings',
                  ownershipType: 'INDIVIDUAL',
                },
                id: 'c2b6547c-6189-42b8-bd63-3993761825a0',
                links: {
                  self: 'https://api.up.com.au/api/v1/accounts/c2b6547c-6189-42b8-bd63-3993761825a0',
                },
                relationships: {
                  transactions: {
                    links: {
                      related:
                        'https://api.up.com.au/api/v1/accounts/c2b6547c-6189-42b8-bd63-3993761825a0/transactions',
                    },
                  },
                },
                type: 'accounts',
              },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Retrieve account',
      tags: ['Accounts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
