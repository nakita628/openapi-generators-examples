import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, ExpenseSchema, ExpensesSchema } from '../components'

export const expensesHandler = new Hono()
  .get(
    '/expenses',
    describeRoute({
      summary: 'Retrieve a list of expenses',
      operationId: 'getExpenses',
      description:
        "Get all your expenses, or use the query parameters to filter the results.\n\nThe expenses are sorted by the `expense_date` value in reverse chronological order, and they're **paginated**.\nThe maximum number of expenses returned per page is specified by the `count` parameter.\nTo get the next page of results, make a new request and use the `expense_date` value from the last item of the previous page as the value for the `to` parameter.\n\nThe data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively.\n\n:::note\n- The API returns a maximum of 500 expenses per request.\n- This feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Expenses'],
      responses: {
        '200': {
          description: 'List of expenses',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExpensesSchema)),
              example: [
                {
                  id: '8decf9f8-053e-46cb-92d8-a7b450fe5ae0',
                  state: 'approved',
                  transaction_type: 'card_payment',
                  description: 'Printer paper',
                  submitted_at: '2024-09-13T20:48:40.912Z',
                  completed_at: '2024-09-13T20:48:40.948Z',
                  payer: 'Ray Trenfield',
                  merchant: 'Best Printers Company',
                  transaction_id: '163e0ef6-2414-4fcf-846f-1f871059d506',
                  expense_date: '2024-09-13T18:47:01.782Z',
                  splits: [
                    {
                      amount: { amount: 15.39, currency: 'GBP' },
                      category: {
                        id: '71b9ec74-d5ff-4aa1-a489-f8dc39d4c9b7',
                        name: 'Printing & Stationery',
                        code: '461',
                      },
                      labels: { 'Office supplies': ['photocopying'], Department: ['HR'] },
                      tax_rate: {
                        id: '5704fdd2-bac2-42ec-bab0-e075182260be',
                        name: 'VAT',
                        percentage: 20,
                      },
                    },
                    {
                      amount: { amount: 8.99, currency: 'GBP' },
                      category: {
                        id: 'a5532a5e-d859-4795-967b-14723f8920ea',
                        name: 'Electronics',
                        code: '573',
                      },
                      labels: { 'Office supplies': ['photocopying'], Department: ['HR'] },
                      tax_rate: {
                        id: 'd92efe31-fc26-4364-af4b-3630c1057ece',
                        name: 'No VAT',
                        percentage: 0,
                      },
                    },
                  ],
                  labels: { 'Office supplies': ['photocopying'], Department: ['HR'] },
                  receipt_ids: ['84c0169a-37f9-4bfa-ab1e-f2c81dbc34cf'],
                  spent_amount: { amount: 24.38, currency: 'GBP' },
                },
                {
                  id: '8498b232-28ba-4baf-b33d-22fb464e83c8',
                  state: 'missing_info',
                  transaction_type: 'fee',
                  description: 'Expenses app charges',
                  payer: 'Bingston Labs',
                  transaction_id: '91b56d41-7b42-40e8-8970-0082cf965e6e',
                  expense_date: '2024-09-04T13:39:18.606Z',
                  splits: [
                    {
                      amount: { amount: 17.68, currency: 'EUR' },
                      category: {
                        id: '95bf2a30-7284-4664-989a-1dcb51e2053a',
                        name: 'General Expenses',
                        code: '429',
                      },
                      labels: {},
                      tax_rate: {
                        id: '812f50e7-37b3-480b-a7c4-2ad08442f7cf',
                        name: '20% (VAT on Expenses)',
                        percentage: 20,
                      },
                    },
                  ],
                  labels: {},
                  receipt_ids: ['d97d062f-5aae-4a0c-b5f3-52ae134d384d'],
                  spent_amount: { amount: 17.68, currency: 'EUR' },
                },
                {
                  id: 'a0e0294e-0460-42f4-bd97-f969469f1afc',
                  state: 'missing_info',
                  transaction_type: 'mileage_reimbursement',
                  payer: 'John Smith',
                  expense_date: '2025-10-6T08:34:18.123Z',
                  splits: [
                    {
                      amount: { amount: 25.99, currency: 'EUR' },
                      category: {
                        id: 'dab86546-a442-464a-9bad-18a826542b03',
                        name: 'Vehicle Operating Expenses',
                      },
                      labels: {},
                      tax_rate: {
                        id: '728980d1-aa76-44f5-8902-53520160bfeb',
                        name: '20% Fuel bills',
                        percentage: 20,
                      },
                    },
                  ],
                  labels: {},
                  receipt_ids: [],
                  spent_amount: { amount: 25.99, currency: 'EUR' },
                },
                {
                  id: 'b6f4e0c2-8a3d-4e61-9c50-2f7a9b1c4d8e',
                  state: 'approved',
                  transaction_type: 'card_payment',
                  description: 'Client visit - accommodation and dinner',
                  submitted_at: '2025-11-14T19:02:11.224Z',
                  completed_at: '2025-11-14T19:02:33.901Z',
                  payer: 'Amara Okafor',
                  merchant: 'Hotel do Cais',
                  transaction_id: '7f3a2c9e-4b5d-4f2a-8c31-2d6e9b1a7f05',
                  expense_date: '2025-11-13T21:47:01.782Z',
                  splits: [
                    {
                      amount: { amount: 45, currency: 'GBP' },
                      category: {
                        id: '2f76152a-2b14-4390-aa32-bbab02a1e98c',
                        name: 'Meals & Entertainment',
                        code: '500',
                      },
                      labels: { Hospitality: ['client visit'] },
                      tax_rate: {
                        id: '5704fdd2-bac2-42ec-bab0-e075182260be',
                        name: 'VAT',
                        percentage: 20,
                      },
                    },
                    {
                      amount: { amount: 210, currency: 'GBP' },
                      category: {
                        id: 'c729ea95-3ae7-4d21-91f7-1a69844175f2',
                        name: 'Travel & Lodging',
                        code: '460',
                      },
                      labels: { Hospitality: ['client visit'] },
                      tax_rate: {
                        id: 'd92efe31-fc26-4364-af4b-3630c1057ece',
                        name: 'No VAT',
                        percentage: 0,
                      },
                    },
                  ],
                  labels: { Hospitality: ['client visit'] },
                  receipt_ids: ['2d84c9fa-47b3-4a1e-b5f7-3c8a9d0e6f21'],
                  spent_amount: { amount: 295.8, currency: 'EUR' },
                },
              ],
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'Forbidden\n\nReturned, for example, when the Expenses API is disabled for the business that is trying to use it.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: { message: 'Expenses API for business is disabled', code: 9002 },
            },
          },
        },
        '422': {
          description:
            'Unprocessable content\n\nReturned, for example, when the Expenses feature (not just the API) is disabled for the business.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: { message: 'Expenses feature is not enabled', code: 3470 },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          state: Schema.optionalKey(
            Schema.Literals([
              'missing_info',
              'awaiting_review',
              'reverted',
              'pending_reimbursement',
              'refund_requested',
              'refunded',
              'approved',
              'rejected',
            ]),
          ),
          transaction_type: Schema.optionalKey(
            Schema.Literals([
              'atm',
              'card_payment',
              'fee',
              'transfer',
              'external',
              'mileage_reimbursement',
              'rev_payment',
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/expenses/:expense_id',
    describeRoute({
      summary: 'Retrieve an expense',
      operationId: 'getExpense',
      description:
        'Get the information about a specific expense by ID.\n\nThe data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively.\n\n:::note\nThis feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Expenses'],
      responses: {
        '200': {
          description: 'Expense',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExpenseSchema)),
              examples: {
                expense_approved: {
                  summary: 'Approved expense, with labels and multiple splits',
                  value: {
                    id: '8decf9f8-053e-46cb-92d8-a7b450fe5ae0',
                    state: 'approved',
                    transaction_type: 'card_payment',
                    description: 'Printer paper',
                    submitted_at: '2024-09-13T20:48:40.912Z',
                    completed_at: '2024-09-13T20:48:40.948Z',
                    payer: 'Ray Trenfield',
                    merchant: 'Best Printers Company',
                    transaction_id: '163e0ef6-2414-4fcf-846f-1f871059d506',
                    expense_date: '2024-09-13T18:47:01.782Z',
                    splits: [
                      {
                        amount: { amount: 15.39, currency: 'GBP' },
                        category: {
                          id: '71b9ec74-d5ff-4aa1-a489-f8dc39d4c9b7',
                          name: 'Printing & Stationery',
                          code: '461',
                        },
                        labels: { 'Office supplies': ['photocopying'], Department: ['HR'] },
                        tax_rate: {
                          id: '5704fdd2-bac2-42ec-bab0-e075182260be',
                          name: 'VAT',
                          percentage: 20,
                        },
                      },
                      {
                        amount: { amount: 8.99, currency: 'GBP' },
                        category: {
                          id: 'a5532a5e-d859-4795-967b-14723f8920ea',
                          name: 'Electronics',
                          code: '573',
                        },
                        labels: { 'Office supplies': ['photocopying'], Department: ['HR'] },
                        tax_rate: {
                          id: 'd92efe31-fc26-4364-af4b-3630c1057ece',
                          name: 'No VAT',
                          percentage: 0,
                        },
                      },
                    ],
                    labels: { 'Office supplies': ['photocopying'], Department: ['HR'] },
                    receipt_ids: ['84c0169a-37f9-4bfa-ab1e-f2c81dbc34cf'],
                    spent_amount: { amount: 24.38, currency: 'GBP' },
                  },
                },
                expense_with_fx: {
                  summary: 'Approved expense with FX, split amounts in GBP and spent amount in EUR',
                  value: {
                    id: 'b6f4e0c2-8a3d-4e61-9c50-2f7a9b1c4d8e',
                    state: 'approved',
                    transaction_type: 'card_payment',
                    description: 'Client visit - accommodation and dinner',
                    submitted_at: '2025-11-14T19:02:11.224Z',
                    completed_at: '2025-11-14T19:02:33.901Z',
                    payer: 'Amara Okafor',
                    merchant: 'Hotel do Cais',
                    transaction_id: '7f3a2c9e-4b5d-4f2a-8c31-2d6e9b1a7f05',
                    expense_date: '2025-11-13T21:47:01.782Z',
                    splits: [
                      {
                        amount: { amount: 45, currency: 'GBP' },
                        category: {
                          id: '2f76152a-2b14-4390-aa32-bbab02a1e98c',
                          name: 'Meals & Entertainment',
                          code: '500',
                        },
                        labels: { Hospitality: ['client visit'] },
                        tax_rate: {
                          id: '5704fdd2-bac2-42ec-bab0-e075182260be',
                          name: 'VAT',
                          percentage: 20,
                        },
                      },
                      {
                        amount: { amount: 210, currency: 'GBP' },
                        category: {
                          id: 'c729ea95-3ae7-4d21-91f7-1a69844175f2',
                          name: 'Travel & Lodging',
                          code: '460',
                        },
                        labels: { Hospitality: ['client visit'] },
                        tax_rate: {
                          id: 'd92efe31-fc26-4364-af4b-3630c1057ece',
                          name: 'No VAT',
                          percentage: 0,
                        },
                      },
                    ],
                    labels: { Hospitality: ['client visit'] },
                    receipt_ids: ['2d84c9fa-47b3-4a1e-b5f7-3c8a9d0e6f21'],
                    spent_amount: { amount: 295.8, currency: 'EUR' },
                  },
                },
                expense_awaiting_review: {
                  summary: 'Expense awaiting review, with external transaction',
                  value: {
                    id: '7ff44b9f-556b-4dce-8e39-4a667246f49f',
                    state: 'awaiting_review',
                    transaction_type: 'external',
                    description: 'Snack',
                    submitted_at: '2024-09-11T13:19:24.659Z',
                    payer: 'Chima Aragonye',
                    merchant: 'Go FroYo Co.',
                    expense_date: '2024-01-21T00:00:00Z',
                    splits: [
                      {
                        amount: { amount: 5, currency: 'GBP' },
                        category: {
                          id: '95bf2a30-7284-4664-989a-1dcb51e2053a',
                          name: 'General Expenses',
                          code: '429',
                        },
                        labels: {},
                        tax_rate: {
                          id: 'd92efe31-fc26-4364-af4b-3630c1057ece',
                          name: 'No VAT',
                          percentage: 0,
                        },
                      },
                    ],
                    labels: {},
                    receipt_ids: [],
                    spent_amount: { amount: 5, currency: 'GBP' },
                  },
                },
                expense_missing_info: {
                  summary: 'Expense missing information',
                  value: {
                    id: '8498b232-28ba-4baf-b33d-22fb464e83c8',
                    state: 'missing_info',
                    transaction_type: 'fee',
                    description: 'Expenses app charges',
                    payer: 'Bingston Labs',
                    transaction_id: '91b56d41-7b42-40e8-8970-0082cf965e6e',
                    expense_date: '2024-09-04T13:39:18.606Z',
                    splits: [
                      {
                        amount: { amount: 17.68, currency: 'EUR' },
                        category: {
                          id: '95bf2a30-7284-4664-989a-1dcb51e2053a',
                          name: 'General Expenses',
                          code: '429',
                        },
                        labels: {},
                        tax_rate: {
                          id: '812f50e7-37b3-480b-a7c4-2ad08442f7cf',
                          name: '20% (VAT on Expenses)',
                          percentage: 20,
                        },
                      },
                    ],
                    labels: {},
                    receipt_ids: ['d97d062f-5aae-4a0c-b5f3-52ae134d384d'],
                    spent_amount: { amount: 17.68, currency: 'EUR' },
                  },
                },
                expense_reverted: {
                  summary: 'Reverted expense',
                  value: {
                    id: '9b9cf87a-e17f-4854-8800-515a0475c4df',
                    state: 'reverted',
                    transaction_type: 'transfer',
                    payer: 'Mindy Carter',
                    transaction_id: '5581efb8-6b98-4c2b-bdcd-1270062a8d48',
                    expense_date: '2024-09-16T12:48:39.960Z',
                    splits: [{ amount: { amount: 100, currency: 'EUR' }, labels: {} }],
                    labels: {},
                    receipt_ids: [],
                    spent_amount: { amount: 100, currency: 'EUR' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'Forbidden\n\nReturned, for example, when the access token is missing the required [scope](https://developer.revolut.com/docs/api/business#access-token) or if the Expenses API is disabled for the business.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  summary: 'Forbidden',
                  value: { message: 'This action is forbidden', code: 9002 },
                },
                api_disabled: {
                  summary: 'Feature disabled',
                  value: { message: 'Expenses API for business is disabled', code: 9002 },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: {
                message: "Expense 'bd415411-6e3e-46e7-af07-42f9b790c44e' not found",
                code: 3006,
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable content\n\nReturned, for example, when the Expenses feature (not just the API) is disabled for the business.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: { message: 'Expenses feature is not enabled', code: 3470 },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ expense_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/expenses/:expense_id/receipts/:receipt_id/content',
    describeRoute({
      summary: 'Retrieve a receipt related to an expense',
      operationId: 'getExpenseReceipt',
      description:
        "Get the receipt related to an expense by providing the receipt's ID.\n\n:::note\nThis feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Expenses'],
      responses: {
        '200': {
          description: 'Receipt content. The exact format depends on the receipt.',
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
              examples: { receipt_pdf: { summary: 'A PDF receipt', value: '@sample-receipt.pdf' } },
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'Forbidden\n\nReturned, for example, when the access token is missing the required [scope](https://developer.revolut.com/docs/api/business#access-token) or if the Expenses API is disabled for the business.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                forbidden: {
                  summary: 'Forbidden',
                  value: { message: 'This action is forbidden', code: 9002 },
                },
                api_disabled: {
                  summary: 'Feature disabled',
                  value: { message: 'Expenses API for business is disabled', code: 9002 },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: {
                message:
                  "Receipt 'cea368fe-c757-44ce-b2cc-3da94b3d13a6' for expense '3e45f3d7-9919-46df-9793-300726c9fed1' not found",
                code: 3006,
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable content\n\nReturned, for example, when the Expenses feature (not just the API) is disabled for the business.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: { message: 'Expenses feature is not enabled', code: 3470 },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expense_id: Schema.String.check(Schema.isUUID()),
          receipt_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
