import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  AdjustmentSchema,
  AdjustmentActionQuerySchema,
  AdjustmentStatusQuerySchema,
  AdjustmentCreateSchema,
  DispositionSchema,
  AdjustmentCreditNotePdfSchema,
} from '../components'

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

export const adjustmentsHandler = new Hono()
  .get(
    '/adjustments',
    describeRoute({
      operationId: 'list-adjustments',
      summary: 'List adjustments',
      description:
        'Returns a paginated list of adjustments. Use the query parameters to page through results.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Array(AdjustmentSchema), meta: PaginatedMetaSchema }),
                ),
              ),
              examples: {
                'List adjustments (200)': {
                  summary: 'List adjustments (200)',
                  value: {
                    data: [
                      {
                        id: 'adj_01hvgf2s84dr6reszzg29zbvcm',
                        action: 'refund',
                        type: 'partial',
                        transaction_id: 'txn_01hvcc93znj3mpqt1tenkjb04y',
                        subscription_id: 'sub_01hvccbx32q2gb40sqx7n42430',
                        customer_id: 'ctm_01hrffh7gvp29kc7xahm8wddwa',
                        reason: 'error',
                        currency_code: 'USD',
                        status: 'pending_approval',
                        items: [
                          {
                            id: 'adjitm_01hvgf2s84dr6reszzg2gx70gj',
                            item_id: 'txnitm_01hvcc94b7qgz60qmrqmbm19zw',
                            type: 'partial',
                            amount: '100',
                            proration: null,
                            totals: { subtotal: '92', tax: '8', total: '100' },
                          },
                        ],
                        totals: {
                          subtotal: '92',
                          tax: '8',
                          total: '100',
                          fee: '5',
                          earnings: '87',
                          currency_code: 'USD',
                          retained_fee: '5',
                        },
                        payout_totals: {
                          subtotal: '92',
                          tax: '8',
                          total: '100',
                          fee: '5',
                          earnings: '87',
                          currency_code: 'USD',
                          retained_fee: '5',
                          chargeback_fee: { amount: '10', original: null },
                        },
                        created_at: '2024-04-15T08:48:20.239695Z',
                        updated_at: '2024-04-15T08:48:20.239695Z',
                        credit_applied_to_balance: null,
                        tax_rates_used: [],
                      },
                      {
                        id: 'adj_01hp46vn5px3nntyy2hr8gnv73',
                        action: 'credit',
                        type: 'partial',
                        credit_applied_to_balance: true,
                        transaction_id: 'txn_01hp46m5hyz2g3e9ar31pzy2kc',
                        subscription_id: 'sub_01hp463gxfvndqjjyqn2n7tkth',
                        customer_id: 'ctm_01hp462x4578nc20acj9g956yy',
                        reason: 'subscription_recurring',
                        currency_code: 'USD',
                        status: 'pending_approval',
                        items: [
                          {
                            id: 'adjitm_01hp46vn5qkvqg09m1r8qkdwrx',
                            item_id: 'txnitm_01hp46m5xkw9zthfvxre4dgtp0',
                            type: 'proration',
                            amount: '163261',
                            proration: {
                              rate: '0.9999',
                              billing_period: {
                                starts_at: '2024-02-08T11:15:15.582Z',
                                ends_at: '2024-03-08T11:02:03.946454Z',
                              },
                            },
                            totals: { subtotal: '149953', tax: '13308', total: '163261' },
                          },
                          {
                            id: 'adjitm_01hp46vn5qkvqg09m1ra13rqsj',
                            item_id: 'txnitm_01hp46m5xkw9zthfvxrpf9r0pd',
                            type: 'proration',
                            amount: '31020',
                            proration: {
                              rate: '0.9999',
                              billing_period: {
                                starts_at: '2024-02-08T11:15:15.596Z',
                                ends_at: '2024-03-08T11:02:03.946454Z',
                              },
                            },
                            totals: { subtotal: '28491', tax: '2529', total: '31020' },
                          },
                        ],
                        totals: {
                          subtotal: '178444',
                          tax: '15837',
                          total: '194281',
                          fee: '9764',
                          retained_fee: '9764',
                          earnings: '168680',
                          currency_code: 'USD',
                        },
                        payout_totals: {
                          subtotal: '178444',
                          tax: '15837',
                          total: '194281',
                          fee: '9764',
                          earnings: '168680',
                          currency_code: 'USD',
                          retained_fee: '9764',
                          chargeback_fee: { amount: '0', original: null },
                        },
                        created_at: '2024-02-08T11:15:15.779373Z',
                        updated_at: '2024-02-08T11:15:15.779374Z',
                        tax_rates_used: [],
                      },
                      {
                        id: 'adj_01hkrape8pq0s8yxbpd76htz33',
                        action: 'credit',
                        type: 'partial',
                        credit_applied_to_balance: true,
                        transaction_id: 'txn_01hj327s2cpxh4mprx55p5qwdz',
                        subscription_id: 'sub_01hj32a99syawqhdkkbpxacwgb',
                        customer_id: 'ctm_01hj3289s46amtzv8vr57xtnxp',
                        reason: 'subscription_recurring',
                        currency_code: 'USD',
                        status: 'approved',
                        items: [
                          {
                            id: 'adjitm_01hkrape8pq0s8yxbpdcrkakf4',
                            item_id: 'txnitm_01hj328ac2ak7h82bjg443x4px',
                            type: 'proration',
                            amount: '6783',
                            proration: {
                              rate: '0.62305',
                              billing_period: {
                                starts_at: '2024-01-01T00:00:00Z',
                                ends_at: '2024-01-20T07:33:49.542313Z',
                              },
                            },
                            totals: { subtotal: '6230', tax: '553', total: '6783' },
                          },
                          {
                            id: 'adjitm_01hkrape8pq0s8yxbpd9x3bp1f',
                            item_id: 'txnitm_01hj328ac2ak7h82bjfzdk992c',
                            type: 'proration',
                            amount: '20350',
                            proration: {
                              rate: '0.62305',
                              billing_period: {
                                starts_at: '2024-01-01T00:00:00Z',
                                ends_at: '2024-01-20T07:33:49.542313Z',
                              },
                            },
                            totals: { subtotal: '18691', tax: '1659', total: '20350' },
                          },
                        ],
                        totals: {
                          subtotal: '24921',
                          tax: '2212',
                          total: '27133',
                          fee: '1378',
                          retained_fee: '1378',
                          earnings: '23543',
                          currency_code: 'USD',
                        },
                        payout_totals: {
                          subtotal: '24921',
                          tax: '2212',
                          total: '27133',
                          fee: '1378',
                          earnings: '23543',
                          currency_code: 'USD',
                          retained_fee: '1378',
                          chargeback_fee: { amount: '0', original: null },
                        },
                        created_at: '2024-01-10T00:00:02.343628Z',
                        updated_at: '2024-01-10T00:00:05.88352Z',
                        tax_rates_used: [],
                      },
                      {
                        id: 'adj_01hkmv8zzdphm0szm330xw4ryh',
                        action: 'credit_reverse',
                        type: 'partial',
                        credit_applied_to_balance: true,
                        transaction_id: 'txn_01hkmv58gk496gyak35j4gt1nh',
                        subscription_id: 'sub_01hkmv7trnae9vbksdqpmctnmg',
                        customer_id: 'ctm_01hkmv5x0djj0xae30nmqxmdc0',
                        reason: 'subscription_update_failed',
                        currency_code: 'USD',
                        status: 'approved',
                        items: [
                          {
                            id: 'adjitm_01hkmv8zzdphm0szm3314waab3',
                            item_id: 'txnitm_01hkmv5xkdf83cvkevfy9z2s4m',
                            type: 'proration',
                            amount: '-32662',
                            proration: {
                              rate: '1',
                              billing_period: {
                                starts_at: '2024-01-08T15:32:46.434Z',
                                ends_at: '2024-02-08T15:32:10.959052Z',
                              },
                            },
                            totals: { subtotal: '-30000', tax: '-2662', total: '-32662' },
                          },
                        ],
                        totals: {
                          subtotal: '-30000',
                          tax: '-2662',
                          total: '-32662',
                          fee: '-1658',
                          retained_fee: '-1658',
                          earnings: '-28342',
                          currency_code: 'USD',
                        },
                        payout_totals: {
                          subtotal: '-30000',
                          tax: '-2662',
                          total: '-32662',
                          fee: '-1658',
                          earnings: '-28342',
                          currency_code: 'USD',
                          retained_fee: '-1658',
                          chargeback_fee: { amount: '0', original: null },
                        },
                        created_at: '2024-01-08T15:32:49.774707Z',
                        updated_at: '2024-01-08T15:32:49.774707Z',
                        tax_rates_used: [],
                      },
                      {
                        id: 'adj_01hkmv8wv1e8yt0k1q0h5h2cq2',
                        action: 'credit',
                        type: 'partial',
                        credit_applied_to_balance: true,
                        transaction_id: 'txn_01hkmv58gk496gyak35j4gt1nh',
                        subscription_id: 'sub_01hkmv7trnae9vbksdqpmctnmg',
                        customer_id: 'ctm_01hkmv5x0djj0xae30nmqxmdc0',
                        reason: 'subscription_recurring',
                        currency_code: 'USD',
                        status: 'reversed',
                        items: [
                          {
                            id: 'adjitm_01hkmv8wv1e8yt0k1q0kskhgks',
                            item_id: 'txnitm_01hkmv5xkdf83cvkevfy9z2s4m',
                            type: 'proration',
                            amount: '32662',
                            proration: {
                              rate: '1',
                              billing_period: {
                                starts_at: '2024-01-08T15:32:46.434Z',
                                ends_at: '2024-02-08T15:32:10.959052Z',
                              },
                            },
                            totals: { subtotal: '30000', tax: '2662', total: '32662' },
                          },
                        ],
                        totals: {
                          subtotal: '30000',
                          tax: '2662',
                          total: '32662',
                          fee: '1658',
                          retained_fee: '1658',
                          earnings: '28342',
                          currency_code: 'USD',
                        },
                        payout_totals: {
                          subtotal: '30000',
                          tax: '2662',
                          total: '32662',
                          fee: '1658',
                          earnings: '28342',
                          currency_code: 'USD',
                          retained_fee: '1658',
                          chargeback_fee: { amount: '0', original: null },
                        },
                        created_at: '2024-01-08T15:32:46.571866Z',
                        updated_at: '2024-01-08T15:32:49.774707Z',
                        tax_rates_used: [],
                      },
                    ],
                    meta: {
                      request_id: '8295b301-8306-436d-813a-55f6ed03ccf8',
                      pagination: {
                        per_page: 10,
                        next: 'https://api.paddle.com/adjustments?after=adj_01hkmv8wv1e8yt0k1q0h5h2cq2',
                        has_more: false,
                        estimated_total: 5,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Adjustments'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/adjustments/list-adjustments',
        description: 'List adjustments',
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String())),
          after: Type.Optional(Type.String()),
          action: Type.Optional(Type.Array(AdjustmentActionQuerySchema)),
          customer_id: Type.Optional(Type.Array(Type.String())),
          order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(Type.Array(AdjustmentStatusQuerySchema)),
          subscription_id: Type.Optional(Type.Array(Type.String())),
          transaction_id: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adjustments',
    describeRoute({
      operationId: 'create-adjustment',
      summary: 'Create an adjustment',
      description:
        "Creates an adjustment for one or more transaction items.\n\nYou can create adjustments to refund or credit all or part of a transaction and its items:\n\n* Refunds return an amount to a customer's original payment method. You can create refund adjustments for transactions that are `completed`.\n* Credits reduce the amount that a customer has to pay for a transaction. You can create credit adjustments for manually-collected transactions that are `billed` or `past_due`.\n\nYou can create adjustments to refund transactions that are `completed`, or to reduce the amount to due on manually-collected transactions that are `billed` or `past_due`.\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but [some are automatically approved](https://developer.paddle.com/build/transactions/create-transaction-adjustments#background-refunds). For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nAdjustments can apply to some or all items on a transaction. You'll need the Paddle ID of the transaction to create a refund or credit for, along with the Paddle ID of any transaction items (`details.line_items[].id`).\n\nIf successful, your response includes a copy of the new adjustment entity.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: AdjustmentSchema, meta: MetaSchema })),
              ),
              examples: {
                'Create an adjustment (201)': {
                  summary: 'Create an adjustment (201)',
                  value: {
                    data: {
                      id: 'adj_01hvgf2s84dr6reszzg29zbvcm',
                      action: 'refund',
                      type: 'partial',
                      transaction_id: 'txn_01hvcc93znj3mpqt1tenkjb04y',
                      subscription_id: 'sub_01hvccbx32q2gb40sqx7n42430',
                      customer_id: 'ctm_01hrffh7gvp29kc7xahm8wddwa',
                      reason: 'error',
                      currency_code: 'USD',
                      status: 'pending_approval',
                      items: [
                        {
                          id: 'adjitm_01hvgf2s84dr6reszzg2gx70gj',
                          item_id: 'txnitm_01hvcc94b7qgz60qmrqmbm19zw',
                          type: 'partial',
                          amount: '100',
                          proration: null,
                          totals: { subtotal: '92', tax: '8', total: '100' },
                        },
                      ],
                      totals: {
                        subtotal: '92',
                        tax: '8',
                        total: '100',
                        fee: '5',
                        earnings: '87',
                        currency_code: 'USD',
                        retained_fee: '5',
                      },
                      payout_totals: {
                        subtotal: '92',
                        tax: '8',
                        total: '100',
                        fee: '5',
                        earnings: '87',
                        currency_code: 'USD',
                        retained_fee: '5',
                        chargeback_fee: { amount: '10', original: null },
                      },
                      created_at: '2024-04-15T08:48:20.239695Z',
                      updated_at: '2024-04-15T08:48:20.239695Z',
                      credit_applied_to_balance: null,
                      tax_rates_used: [],
                    },
                    meta: { request_id: 'c1906ac5-c210-4443-ba9b-122ecaeb506d' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Adjustments'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/adjustments/create-adjustment',
        description: 'Create an adjustment',
      },
    }),
    validator('json', toStandardSchemaV1(AdjustmentCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adjustments/:adjustment_id/credit-note',
    describeRoute({
      operationId: 'get-adjustment-credit-note',
      summary: 'Get a PDF credit note for an adjustment',
      description:
        'Returns a link to a credit note PDF for an adjustment.\n\nCredit note PDFs are created for refunds and credits as a record of an adjustment.\n\nThe link returned is not a permanent link. It expires after an hour.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: AdjustmentCreditNotePdfSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get a PDF credit note for an adjustment (200)': {
                  summary: 'Get a PDF credit note for an adjustment (200)',
                  value: {
                    data: {
                      url: 'https://paddle-production-invoice-service-pdfs.s3.amazonaws.com/credit_notes/15839/crdnt_01j4scmgpbtbxap16573dtck9n/credit_notes_296-10016_Paddle-com.pdf',
                    },
                    meta: { request_id: 'e34d4a9c-2088-447d-a3a1-1da5ce74f507' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
      tags: ['Adjustments'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/adjustments/get-credit-note-pdf',
        description: 'Get a PDF credit note for an adjustment',
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ adjustment_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          disposition: Type.Optional(
            Type.Intersect([DispositionSchema], { default: 'attachment' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
