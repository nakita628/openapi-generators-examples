import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  GetTransactionResponseSchema,
  ListTransactionsResponseSchema,
  TransactionStatusEnumSchema,
  UpdateTransactionCategoryRequestSchema,
  UpdateTransactionTagsRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    describeRoute({
      description:
        'Retrieve a list of all transactions across all accounts for the currently\nauthenticated user. The returned list is [paginated](#pagination) and can\nbe scrolled by following the `next` and `prev` links where present. To\nnarrow the results to a specific date range pass one or both of\n`filter[since]` and `filter[until]` in the query string. These filter\nparameters **should not** be used for pagination. Results are ordered\nnewest first to oldest last.\n',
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
              headers: { Authorization: 'Bearer up:demo:9iP9L9BTmcPc1dTh' },
              pathParameters: {},
              payload: null,
              queryParameters: {
                'filter[status]': 'SETTLED',
                'filter[tag]': 'Pizza Night',
                'page[size]': 1,
              },
            },
            response: {
              data: [
                {
                  attributes: {
                    amount: { currencyCode: 'AUD', value: '-59.98', valueInBaseUnits: -5998 },
                    cashback: null,
                    createdAt: '2022-01-12T07:48:33+11:00',
                    description: 'David Taylor',
                    foreignAmount: null,
                    holdInfo: null,
                    isCategorizable: true,
                    message: 'Money for the pizzas last night.',
                    rawText: null,
                    roundUp: null,
                    settledAt: '2022-01-12T07:48:33+11:00',
                    status: 'SETTLED',
                  },
                  id: 'f2020933-8b6c-47a8-bb4e-fe5477d876c1',
                  links: {
                    self: 'https://api.up.com.au/api/v1/transactions/f2020933-8b6c-47a8-bb4e-fe5477d876c1',
                  },
                  relationships: {
                    account: {
                      data: { id: '3050a1f9-5157-4b71-99c5-3524c083ecfe', type: 'accounts' },
                      links: {
                        related:
                          'https://api.up.com.au/api/v1/accounts/3050a1f9-5157-4b71-99c5-3524c083ecfe',
                      },
                    },
                    category: {
                      data: null,
                      links: {
                        self: 'https://api.up.com.au/api/v1/transactions/f2020933-8b6c-47a8-bb4e-fe5477d876c1/relationships/category',
                      },
                    },
                    parentCategory: { data: null },
                    tags: {
                      data: [{ id: 'Pizza Night', type: 'tags' }],
                      links: {
                        self: 'https://api.up.com.au/api/v1/transactions/f2020933-8b6c-47a8-bb4e-fe5477d876c1/relationships/tags',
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
      summary: 'List transactions',
      tags: ['Transactions'],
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
    '/transactions/:id',
    describeRoute({
      description: 'Retrieve a specific transaction by providing its unique identifier.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTransactionResponseSchema)),
            },
          },
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:XLk9FDAi6bniOFR9' },
              pathParameters: { id: '7c125426-98b7-4cd5-b899-95db54f5c6c1' },
              payload: null,
              queryParameters: {},
            },
            response: {
              data: {
                attributes: {
                  amount: { currencyCode: 'AUD', value: '-107.92', valueInBaseUnits: -10792 },
                  cashback: null,
                  createdAt: '2022-01-10T04:00:00+11:00',
                  description: 'Warung Bebek Bengil',
                  foreignAmount: {
                    currencyCode: 'IDR',
                    value: '-1053698.77',
                    valueInBaseUnits: -105369877,
                  },
                  holdInfo: {
                    amount: { currencyCode: 'AUD', value: '-107.92', valueInBaseUnits: -10792 },
                    foreignAmount: null,
                  },
                  isCategorizable: true,
                  message: null,
                  rawText: 'WARUNG BEBEK, UBUD INDONES',
                  roundUp: {
                    amount: { currencyCode: 'AUD', value: '-0.08', valueInBaseUnits: -8 },
                    boostPortion: null,
                  },
                  settledAt: '2022-01-10T04:00:00+11:00',
                  status: 'SETTLED',
                },
                id: '7c125426-98b7-4cd5-b899-95db54f5c6c1',
                links: {
                  self: 'https://api.up.com.au/api/v1/transactions/7c125426-98b7-4cd5-b899-95db54f5c6c1',
                },
                relationships: {
                  account: {
                    data: { id: '1bf1c1b3-2ea9-48b6-9e94-1bcfcaf56b7d', type: 'accounts' },
                    links: {
                      related:
                        'https://api.up.com.au/api/v1/accounts/1bf1c1b3-2ea9-48b6-9e94-1bcfcaf56b7d',
                    },
                  },
                  category: {
                    data: null,
                    links: {
                      self: 'https://api.up.com.au/api/v1/transactions/7c125426-98b7-4cd5-b899-95db54f5c6c1/relationships/category',
                    },
                  },
                  parentCategory: { data: null },
                  tags: {
                    data: [],
                    links: {
                      self: 'https://api.up.com.au/api/v1/transactions/7c125426-98b7-4cd5-b899-95db54f5c6c1/relationships/tags',
                    },
                  },
                  transferAccount: { data: null },
                },
                type: 'transactions',
              },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Retrieve transaction',
      tags: ['Transactions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactions/:transactionId/relationships/category',
    describeRoute({
      description:
        'Updates the category associated with a transaction. Only transactions\nfor which `isCategorizable` is set to true support this operation. The\n`id` is taken from the list exposed on `/categories` and cannot be one of\nthe top-level (parent) categories. To de-categorize a transaction, set\nthe entire `data` key to `null`. An HTTP `204` is returned on success.\nThe associated category, along with its request URL is also exposed via\nthe `category` relationship on the transaction resource returned from\n`/transactions/{id}`.\n',
      responses: {
        '204': {
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: {
                Authorization: 'Bearer up:demo:FGVj7lJzpYRFBcwQ',
                'Content-Type': 'application/json',
              },
              pathParameters: { transactionId: '5a010c5d-a058-465a-956b-93809e8bbf16' },
              payload: { data: { id: 'restaurants-and-cafes', type: 'categories' } },
              queryParameters: {},
            },
            response: null,
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Categorize transaction',
      tags: ['Categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateTransactionCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transactionId/relationships/tags',
    describeRoute({
      description:
        'Associates one or more tags with a specific transaction. No more than 6\ntags may be present on any single transaction. Duplicate tags are\nsilently ignored. An HTTP `204` is returned on success. The associated\ntags, along with this request URL, are also exposed via the `tags`\nrelationship on the transaction resource returned from\n`/transactions/{id}`.\n',
      responses: {
        '204': {
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: {
                Authorization: 'Bearer up:demo:Sr1VvsqAqKngeTQS',
                'Content-Type': 'application/json',
              },
              pathParameters: { transactionId: 'af2f319c-1edd-4386-ad15-5927f7ead3af' },
              payload: {
                data: [
                  { id: 'Holiday', type: 'tags' },
                  { id: 'Queensland', type: 'tags' },
                ],
              },
              queryParameters: {},
            },
            response: null,
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Add tags to transaction',
      tags: ['Tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateTransactionTagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transactionId/relationships/tags',
    describeRoute({
      description:
        'Disassociates one or more tags from a specific transaction. Tags that are\nnot associated are silently ignored. An HTTP `204` is returned on\nsuccess. The associated tags, along with this request URL, are also\nexposed via the `tags` relationship on the transaction resource returned\nfrom `/transactions/{id}`.\n',
      responses: {
        '204': {
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: {
                Authorization: 'Bearer up:demo:qc6D7GoPamQ09cJH',
                'Content-Type': 'application/json',
              },
              pathParameters: { transactionId: '32e050dc-ed36-462c-9cf6-68d5cb64e289' },
              payload: {
                data: [
                  { id: 'Holiday', type: 'tags' },
                  { id: 'Queensland', type: 'tags' },
                ],
              },
              queryParameters: {},
            },
            response: null,
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Remove tags from transaction',
      tags: ['Tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateTransactionTagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
