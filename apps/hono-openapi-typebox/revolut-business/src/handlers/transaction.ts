import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, TransactionSchema } from '../components'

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

export const transactionHandler = new Hono().get(
  '/transaction/:id',
  describeRoute({
    summary: 'Retrieve a transaction',
    operationId: 'getTransaction',
    description:
      "Retrieve the details of a specific transaction by the transaction's ID.\nThe details can include, for example, cardholder details for card payments.\n\n:::tip [Retrieve by request_id instead]\nAlternatively, you can retrieve a transaction by the **request ID** that was provided for this transaction at the time of its creation, for example, when you [created a payment](https://developer.revolut.com/docs/api/business#create-payment).\n\nTo do that, use the `GET /transactions` endpoint to [retrieve a list of transactions](https://developer.revolut.com/docs/api/business#get-transactions) and provide the `request_id` and appropriate `from`/`to` values as filters.\n:::\n\nFor more details, see the guides: [Retrieve transactions](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Transactions | Read | `transactions:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    responses: {
      '200': {
        description: 'The information about a specific transaction',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TransactionSchema)),
            examples: {
              exchange: {
                summary: 'Exchange',
                value: {
                  id: '640dc0b7-1234-aaaa-1234-92ac4de1dacd',
                  type: 'exchange',
                  state: 'completed',
                  request_id: 'd8f041ab-1234-aaaa-1234-78b6a0b2801f',
                  created_at: '2023-03-12T12:08:07.833414Z',
                  updated_at: '2023-03-12T12:08:07.833414Z',
                  completed_at: '2023-03-12T12:08:07.833705Z',
                  legs: [
                    {
                      leg_id: '640dc0a7-aaaa-a5b5-aaaa-92ac4de1dacd',
                      account_id: '0d1848dc-aaaa-4a9a-aaaa-cae53cbd4baf',
                      amount: -1,
                      currency: 'GBP',
                      bill_amount: -8.39,
                      bill_currency: 'DKK',
                      description: 'Exchanged to DKK',
                      balance: 8.74,
                    },
                    {
                      leg_id: '640dc0a7-aaaa-a5b5-aaaa-92ac4de1dacd',
                      account_id: '246bc9de-aaaa-4f86-aaaa-4d291a5d0390',
                      amount: 8.39,
                      fee: 0.08,
                      currency: 'DKK',
                      description: 'Exchanged from GBP Main',
                      balance: 19.33,
                    },
                  ],
                },
              },
              card_payment: {
                summary: 'Card payment',
                value: {
                  id: '640c2b97-aaaa-1234-aaaa-c47a165c2e7e',
                  type: 'card_payment',
                  state: 'completed',
                  request_id: 'REVP:8988a9a0-aaaa-1234-aaaa-5bcc66d938bf',
                  created_at: '2023-03-11T07:19:51.302559Z',
                  updated_at: '2023-03-12T02:13:36.842322Z',
                  completed_at: '2023-03-12T02:13:36.836595Z',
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
              },
              company_card_payment: {
                summary: 'Payment by card with no holder',
                value: {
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
              },
              outbound_transfer: {
                summary: 'Outbound transfer',
                value: {
                  id: '640c1963-aaaa-1234-aaaa-a6b451197c6a',
                  type: 'transfer',
                  state: 'completed',
                  request_id: '8cc6f5db-aaaa-1234-aaaa-068a05af424e',
                  created_at: '2023-03-11T06:02:11.785704Z',
                  updated_at: '2023-03-11T06:02:14.628964Z',
                  completed_at: '2023-03-11T06:02:14.624946Z',
                  reference: 'Reference example',
                  legs: [
                    {
                      leg_id: '640c1963-aaaa-1234-aaaa-a6b451197c6a',
                      account_id: '0d1848dc-aaaa-1234-aaaa-cae53cbd4baf',
                      counterparty: {
                        id: 'f5a9a06b-aaaa-1234-aaaa-c51df843e30d',
                        account_type: 'external',
                        account_id: '25c9d813-aaaa-1234-aaaa-28334fc4d133',
                      },
                      amount: -100,
                      fee: 0.1,
                      currency: 'GBP',
                      description: 'To John Smith',
                      balance: 9.74,
                    },
                  ],
                },
              },
              inbound_transfer: {
                summary: 'Inbound transfer',
                value: {
                  id: '63f3a305-aaaa-1234-aaaa-54f06420ae58',
                  type: 'transfer',
                  state: 'completed',
                  request_id: '7d3a3358-aaaa-1234-aaaa-c332c49b6431',
                  created_at: '2023-02-20T16:42:45.897576Z',
                  updated_at: '2023-02-20T16:42:45.897576Z',
                  completed_at: '2023-02-20T16:42:45.897845Z',
                  reference: 'Reference 1234',
                  legs: [
                    {
                      leg_id: '63f3a305-aaaa-1234-aaaa-54f06420ae58',
                      account_id: '74d4d6cb-aaaa-1234-aaaa-9604b94e3019',
                      counterparty: { account_type: 'revolut' },
                      amount: 10,
                      currency: 'GBP',
                      description: 'From JOHN SMITH',
                      balance: 3.7,
                    },
                  ],
                },
              },
              internal_transfer: {
                summary: 'Internal transfer',
                value: {
                  id: '640b4fbf-aaaa-1234-aaaa-17a2d10142af',
                  type: 'transfer',
                  state: 'completed',
                  request_id: 'f8bbea44-aaaa-1234-aaaa-113df56660f7',
                  created_at: '2023-03-10T15:41:51.304765Z',
                  updated_at: '2023-03-10T15:41:51.395348Z',
                  completed_at: '2023-03-10T15:41:51.388279Z',
                  legs: [
                    {
                      leg_id: '640b4fbf-aaaa-1234-aaaa-17a2d10142af',
                      account_id: '0d1848dc-aaaa-1234-aaaa-cae53cbd4baf',
                      amount: 100,
                      currency: 'GBP',
                      description: 'To GBP Deposit pocket',
                      balance: 100.84,
                    },
                    {
                      leg_id: '640b4fbf-aaaa-1234-aaaa-17a2d10142af',
                      account_id: '87f2f697-aaaa-1234-aaaa-a20c78c0d24f',
                      amount: 100,
                      currency: 'GBP',
                      description: 'From GBP Regular pocket',
                      balance: 100.65,
                    },
                  ],
                },
              },
              atm_withdrawal: {
                summary: 'ATM withdrawal',
                value: {
                  id: '62d5161d-aaaa-1234-aaaa-219f88258175',
                  type: 'atm',
                  state: 'completed',
                  request_id: 'REVP:b46e51ca-aaaa-1234-aaaa-e54321796ff0',
                  created_at: '2022-07-18T08:13:17.025950Z',
                  updated_at: '2022-07-19T16:21:22.521625Z',
                  completed_at: '2022-07-19T16:21:22.515565Z',
                  merchant: {
                    name: 'Barclays',
                    full_name: 'BARCLAYS*ATM*CANARYWHARF',
                    city: 'Canary Wharf',
                    category_code: '6011',
                    country: 'GBR',
                  },
                  legs: [
                    {
                      leg_id: 'c84cec91-aaaa-1234-aaaa-62d1979dcf3a',
                      account_id: 'dbd3c68b-aaaa-1234-aaaa-5621a117ecbf',
                      amount: -21.22,
                      fee: 0.48,
                      currency: 'GBP',
                      bill_amount: -25,
                      bill_currency: 'EUR',
                      description: 'Cash at Barclays',
                      balance: 9.9,
                    },
                  ],
                  card: {
                    id: '2b1a31bc-4795-4f95-b939-ae9cf911dc6e',
                    card_number: '516760******1234',
                    first_name: 'John',
                    last_name: 'Smith',
                    phone: '+447712341234',
                  },
                },
              },
              top_up: {
                summary: 'Top up',
                value: {
                  id: '63c95e75-aaaa-1234-aaaa-4e7a7768c663',
                  type: 'topup',
                  state: 'completed',
                  request_id: '9d4d90c5-aaaa-1234-aaaa-ac65bf589532',
                  created_at: '2023-01-19T15:15:01.895737Z',
                  updated_at: '2023-01-19T15:16:14.839234Z',
                  completed_at: '2023-01-19T15:16:14.833964Z',
                  reference: 'Top up Revolut account',
                  legs: [
                    {
                      leg_id: '63c95e75-aaaa-1234-aaaa-4e7a7768c663',
                      account_id: '6ce35350-aaaa-1234-aaaa-006d3f739b80',
                      amount: 100,
                      currency: 'EUR',
                      description: 'Payment from John Smith',
                      balance: 1,
                    },
                  ],
                },
              },
              card_chargeback: {
                summary: 'Card chargeback',
                value: {
                  id: '6409e928-aaaa-1234-aaaa-872a41309af1',
                  type: 'card_chargeback',
                  state: 'completed',
                  request_id: 'CARD_CHARGEBACK_eabeb099-aaaa-1234-aaaa-ce72583866bb_0',
                  created_at: '2023-03-09T14:11:52.453528Z',
                  updated_at: '2023-03-09T14:11:52.453528Z',
                  completed_at: '2023-03-09T14:11:52.453740Z',
                  legs: [
                    {
                      leg_id: '6409e928-aaaa-1234-aaaa-872a41309af1',
                      account_id: '0d1848dc-aaaa-1234-aaaa-cae53cbd4baf',
                      amount: 4.68,
                      currency: 'GBP',
                      description: 'Card chargeback for Rev*www.revolut.com',
                      balance: 13.08,
                    },
                  ],
                },
              },
              refund: {
                summary: 'Refund',
                value: {
                  id: '172884ea-a529-4d5f-8a81-8ebab9f23e33',
                  type: 'refund',
                  state: 'completed',
                  request_id: '79fb7626-df83-46eb-b89a-b31b1e1ae2d7',
                  created_at: '2024-03-17T06:05:10.575740Z',
                  updated_at: '2024-03-17T06:05:10.575740Z',
                  completed_at: '2024-03-17T06:05:10.575740Z',
                  related_transaction_id: '640c1963-aaaa-1234-aaaa-a6b451197c6a',
                  legs: [
                    {
                      leg_id: '172884ea-a529-4d5f-8a81-8ebab9f23e33',
                      account_id: '74d4d6cb-aaaa-1234-aaaa-9604b94e3019',
                      amount: 100,
                      currency: 'GBP',
                      description: 'A sample refund description',
                      balance: 109.74,
                    },
                  ],
                },
              },
            },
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
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ id_type: Type.Optional(Type.Literal('request_id')) })),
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
