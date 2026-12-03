import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, TransactionsSchema, TransactionTypeSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const transactionsHandler = new Hono().get(
  '/transactions',
  describeRoute({
    summary: 'Retrieve a list of transactions',
    operationId: 'getTransactions',
    description:
      "Retrieve the historical transactions based on the provided query criteria.\n\nThe transactions are sorted by the `created_at` date in reverse chronological order, and they're **paginated**. \nThe maximum number of transactions returned per page is specified by the `count` parameter. \nTo get the next page of results, make a new request and use the `created_at` date from the last item of the previous page as the value for the `to` parameter.\n\n:::note\nThe API returns a maximum of 1,000 transactions per request.\n:::\n\nFor more details, see the guides: [Retrieve transactions](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Transactions | Read | `transactions:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    responses: {
      '200': {
        description: 'List of historical transactions retrieved',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TransactionsSchema)),
            example: [
              {
                id: '630f9890-95e3-add1-be4a-95f126988221',
                type: 'transfer',
                state: 'pending',
                request_id: 'invoice00912345',
                created_at: '2024-08-31T17:21:20.364171Z',
                updated_at: '2024-08-31T17:21:20.364171Z',
                reference: 'invoice00912345',
                legs: [
                  {
                    leg_id: '630f9890-95e3-add1-0000-95f1269f0000',
                    account_id: '812fff9a-3b0c-4ad1-b41a-cc60899d9900',
                    counterparty: {
                      account_type: 'revolut',
                      account_id: 'e0af9f24-504c-4c5d-bd1d-07edf9f49876',
                    },
                    amount: -1.16,
                    currency: 'EUR',
                    bill_amount: -1,
                    bill_currency: 'GBP',
                    description: 'To John Doe',
                  },
                ],
              },
              {
                id: '640c2b97-aaaa-1234-aaaa-c47a165c2e7e',
                type: 'card_payment',
                state: 'completed',
                request_id: 'REVP:8988a9a0-aaaa-1234-aaaa-5bcc66d938bf',
                created_at: '2024-03-11T07:19:51.302559Z',
                updated_at: '2024-03-12T02:13:36.842322Z',
                completed_at: '2024-03-12T02:13:36.836595Z',
                merchant: {
                  name: 'Acme Corp.',
                  full_name: 'ACME*1234MN1HA2',
                  city: 'New York',
                  category_code: '7311',
                  country: 'USA',
                },
                legs: [
                  {
                    leg_id: '640c2b97-aaaa-1234-aaaa-c47a165c2e7e',
                    account_id: '92e43866-aaaa-1234-aaaa-6e31dd23f024',
                    amount: -47.8,
                    fee: 0.66,
                    currency: 'AED',
                    bill_amount: -13,
                    bill_currency: 'USD',
                    description: 'Acm *1234mn1ha2',
                    balance: 7.74,
                  },
                ],
                card: {
                  id: '2b1a31bc-4795-4f95-b939-ae9cf911dc6e',
                  card_number: '516760******1234',
                  first_name: 'John',
                  last_name: 'Smith',
                  phone: '+12412341234',
                },
                auth_code: '224466',
              },
              {
                id: '6886001b-c4a4-4920-912b-c9d7d2575bf7',
                type: 'card_payment',
                state: 'completed',
                request_id: 'REVP:5b3dc80d-f77b-4073-b245-d05f0acd348f',
                created_at: '2025-09-11T07:19:51.302559Z',
                updated_at: '2025-09-12T02:13:36.842322Z',
                completed_at: '2025-03-12T02:13:36.836595Z',
                merchant: { name: 'Alfa', city: 'Paris', category_code: '7311', country: 'FRA' },
                legs: [
                  {
                    leg_id: '0e82681d-10db-40b7-b6c8-f99c595f1c82',
                    account_id: '5e85a129-74c9-4714-bbd2-d762b42b15fb',
                    amount: -153.32,
                    fee: 0,
                    currency: 'EUR',
                    description: 'Al 1234abcxyz0',
                    balance: 3210.43,
                  },
                ],
                card: {
                  id: '12d6d4c2-288b-4670-8297-444720bd811b',
                  card_number: '456230******1433',
                  references: [
                    { name: 'PNR', value: 'RT12345' },
                    { name: 'Traveller', value: 'John Smith' },
                  ],
                },
                auth_code: '224466',
              },
            ],
          },
        },
      },
      default: {
        description: 'Unexpected error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
    },
    tags: ['Transactions'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String({ default: 'the date-time at which the request is made' })),
        account: Type.Optional(Type.String({ format: 'uuid' })),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(TransactionTypeSchema),
        request_id: Type.Optional(Type.String({ examples: ['invoice00912345'] })),
        state: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created'),
              Type.Literal('pending'),
              Type.Literal('completed'),
              Type.Literal('declined'),
              Type.Literal('failed'),
              Type.Literal('reverted'),
            ]),
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
