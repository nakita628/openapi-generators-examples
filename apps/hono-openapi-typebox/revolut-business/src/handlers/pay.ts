import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  ErrorWithIdSchema,
  IndicativeQuoteRequestSchema,
  IndicativeQuoteResponseSchema,
  PaymentRequirementsRequestSchema,
  PaymentRequirementsResponseSchema,
  TransactionPaymentRequestSchema,
  TransferResponseSchema,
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

export const payHandler = new Hono()
  .post(
    '/pay',
    describeRoute({
      summary: 'Create a transfer to another account or card',
      operationId: 'createPayment',
      description:
        'Make a payment to a counterparty. You can choose either a bank transfer or a card transfer. The resulting transaction has the type `transfer`.\n\nIf you make the payment to another Revolut account, either business or personal, the transaction is executed instantly.\n\nIf the counterparty has multiple payment methods available, for example, 2 accounts, or 1 account and 1 card, you **must specify the account or card** to which you want to transfer the money (`receiver.account_id` or `receiver.card_id` respectively).\n\nFor more details, see the guides: [Send money via bank transfer](https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers) and [Card transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payments | Write | `payments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'PAY'] }],
      responses: {
        '200': {
          description: 'The information about the created transfer',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferResponseSchema)),
              examples: {
                pending: {
                  summary: 'Pending transfer',
                  value: {
                    id: '630f9a62-e488-a9ce-a2d3-a30kkkke03f0',
                    state: 'pending',
                    created_at: '2022-08-31T17:29:06.625613Z',
                  },
                },
                completed: {
                  summary: 'Completed transfer',
                  value: {
                    id: '630f9a62-e488-a9ce-a2d3-a30kkkke03f0',
                    state: 'completed',
                    created_at: '2022-08-31T17:29:06.625613Z',
                    completed_at: '2022-09-01T17:29:06.625613Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nFor example:\n- a duplicate `request_id` is being used\n- the specified `charge_bearer` is not supported\n- the exchange reason is required and `exchange_reason_code` is missing\n- the transfer reason is required and `transfer_reason_code` is missing',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                duplicate_request: {
                  summary: 'Duplicate request_id',
                  value: {
                    code: 3020,
                    message: 'Duplicate request: 1f0f3850-9627-42de-8ad4-a2c497c37d0b',
                  },
                },
                unsupported_charge_bearer: {
                  summary: 'Unsupported charge_bearer',
                  value: {
                    code: 3287,
                    message: "Specified 'charge_bearer' is not supported for this transaction.",
                  },
                },
                missing_exchange_reason_code: {
                  summary: 'Missing exchange_reason_code',
                  value: { code: 3448, message: 'Exchange reason is required' },
                },
                missing_transfer_reason_code: {
                  summary: 'Missing transfer_reason_code',
                  value: { code: 4100, message: 'Please provide a reason for the transaction.' },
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
      tags: ['Transfers'],
    }),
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
    validator('json', toStandardSchemaV1(TransactionPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pay/indicative-quote',
    describeRoute({
      summary: 'Get an indicative quote for a transfer',
      operationId: 'getIndicativeQuote',
      description:
        'Get a non-binding estimate of fees, the exchange rate, and the expected delivery time for a potential [transfer](https://developer.revolut.com/docs/api/business#create-payment).\nNo money is moved and no resource is created.\n\nThe request mirrors the [`/pay` endpoint](https://developer.revolut.com/docs/api/business#create-payment) that is used to initiate a transfer, but it excludes irrelevant fields that do not affect pricing or delivery time, such as the request ID or reference.\n\nIf the counterparty has multiple payment methods available, for example, 2 accounts, or 1 account and 1 card, you **must specify the account or card** to which you want to transfer the money (`receiver.account_id` or `receiver.card_id` respectively).\nNote that in a single request, you can specify either an account or a card, but not both.\n\n:::note[Sandbox behaviour]\nIn Sandbox, this feature is only available for testing.\nWhile **incomplete** or **invalid requests** will return production-like error responses, **complete and valid requests** in Sandbox do not return real values and `estimated_arrival` will always return `instant`.\n:::\n\nFor more details, see the guides: **Check costs and delivery time before paying** section in [Bank transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers#check-costs-and-delivery-time-before-paying) or [Card transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers#check-costs-and-delivery-time-before-paying).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payments | Write | `payments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'PAY'] }],
      responses: {
        '200': {
          description: 'The expected processing attributes for the potential transfer',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IndicativeQuoteResponseSchema)),
              examples: {
                cross_currency_swift: {
                  summary: 'Cross-currency SWIFT payment with fees and exchange rate',
                  value: {
                    amount: { amount: 100.5, currency: 'EUR' },
                    fee: {
                      amount: 20,
                      currency: 'GBP',
                      breakdown: { transfer_fee: { amount: 20, currency: 'GBP' } },
                    },
                    estimated_total: { amount: 106.3, currency: 'GBP' },
                    estimated_exchange_rate: '1.16458',
                    estimated_amount_after_exchange: { amount: 86.3, currency: 'GBP' },
                    estimated_arrival: { date: '2026-05-14', speed: 'instant' },
                  },
                },
                same_currency_internal: {
                  summary: 'Same-currency internal transfer - instant with no fees',
                  value: {
                    amount: { amount: 25, currency: 'GBP' },
                    fee: { amount: 0, currency: 'GBP' },
                    estimated_total: { amount: 25, currency: 'GBP' },
                    estimated_arrival: { date: '2026-05-14', speed: 'instant' },
                  },
                },
                fx_transfer_fees: {
                  summary: 'FX transfer with transfer and exchange fee',
                  value: {
                    amount: { amount: 100.5, currency: 'EUR' },
                    fee: {
                      amount: 5.75,
                      currency: 'GBP',
                      breakdown: {
                        transfer_fee: { amount: 3, currency: 'GBP' },
                        exchange_fee: { amount: 2.75, currency: 'GBP' },
                      },
                    },
                    estimated_total: { amount: 92.05, currency: 'GBP' },
                    estimated_exchange_rate: '1.16458',
                    estimated_amount_after_exchange: { amount: 86.3, currency: 'GBP' },
                    estimated_arrival: { date: '2026-05-14', speed: 'instant' },
                  },
                },
                volatile_fx_rate: {
                  summary: 'Volatile FX rate warning',
                  value: {
                    amount: { amount: 100.5, currency: 'EUR' },
                    fee: {
                      amount: 5.75,
                      currency: 'GBP',
                      breakdown: {
                        transfer_fee: { amount: 3, currency: 'GBP' },
                        exchange_fee: { amount: 2.75, currency: 'GBP' },
                      },
                    },
                    estimated_total: { amount: 92.05, currency: 'GBP' },
                    estimated_exchange_rate: '1.16458',
                    estimated_amount_after_exchange: { amount: 86.3, currency: 'GBP' },
                    estimated_arrival: { date: '2026-05-14', speed: 'instant' },
                    warnings: ['volatile_fx_rate'],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nFor example:\n- the request is invalid (e.g. malformed body, validation failure)\n- both `account_id` and `card_id` are provided in `receiver` (only one of these values can be provided in a single request)\n- the specified `charge_bearer` is not supported\n- `exchange_reason_code` is required for such a transfer but was not provided in the request\n- the specified counterparty, account, or card was not found',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid request (malformed body, validation failure)',
                  value: {
                    error_id: '3bfe9326-87eb-a849-9e35-150de29664dd',
                    code: 2101,
                    message: 'Request body is not valid JSON',
                  },
                },
                missing_counterparty: {
                  summary: 'Missing receiver.counterparty_id',
                  value: {
                    error_id: '6fa7dcdd-bdd3-43d6-bffa-423452083501',
                    code: 2101,
                    message: "'receiver.counterparty_id' is required",
                  },
                },
                missing_account_or_card: {
                  summary:
                    'Missing receiver.account_id or receiver.card_id when multiple options available for counterparty',
                  value: {
                    error_id: '510bea31-df11-4229-84ae-35a9a0dba020',
                    code: 2101,
                    message: "'receiver.account_id' or 'receiver.card_id' is missing",
                  },
                },
                invalid_charge_bearer: {
                  summary: 'Invalid charge_bearer',
                  value: {
                    error_id: 'f2bb54d3-8e8d-49ae-a3db-178afebc9da3',
                    code: 2101,
                    message: "'charge_bearer' must be one of: shared, debtor, prefer_debtor",
                  },
                },
                multiple_receiver_methods: {
                  summary: 'Both account_id and card_id provided',
                  value: {
                    error_id: 'c5698032-4ca2-446b-b43a-e278e21ac100',
                    code: 2101,
                    message: "Both 'account_id' and 'card_id' can't be provided",
                  },
                },
                currency_mismatch: {
                  summary: 'Mismatched currency',
                  value: {
                    error_id: 'ea1fc5c9-d0cb-4614-a19c-71c9ce4e2e72',
                    code: 3187,
                    message:
                      "The payment currency does not match the counterparty's account currency",
                  },
                },
                unsupported_charge_bearer: {
                  summary: 'Unsupported charge_bearer',
                  value: {
                    error_id: 'c4e93983-4bcf-4bbc-88de-171be6811d35',
                    code: 3287,
                    message: "Specified 'charge_bearer' is not supported for this transaction.",
                  },
                },
                missing_exchange_reason_code: {
                  summary: 'Missing exchange_reason_code',
                  value: {
                    error_id: '6e8365f6-560f-469c-9561-07d024fad9c5',
                    code: 3448,
                    message: 'exchange_reason_code is required for this transfer',
                  },
                },
                counterparty_not_found: {
                  summary: 'Invalid recipient - the specified counterparty was not found',
                  value: {
                    error_id: '7300ed0a-bfed-4b47-b46e-6d55c9aa398c',
                    code: 3544,
                    message: 'Counterparty not found f7e6d5c4-b3a2-1098-7654-321fedcba098',
                  },
                },
                account_not_found: {
                  summary:
                    'Invalid recipient - the account specified for the counterparty was not found',
                  value: {
                    error_id: 'ab3d5761-4b97-42dc-b4a4-8c2b010836e7',
                    code: 3544,
                    message:
                      'Account not found for counterparty f7e6d5c4-b3a2-1098-7654-321fedcba098',
                  },
                },
                card_not_found: {
                  summary:
                    'Invalid recipient - the card specified for the counterparty was not found',
                  value: {
                    error_id: 'd89d4df4-e461-47e0-90d8-a79fefcf9e18',
                    code: 3544,
                    message: 'Card not found for counterparty f7e6d5c4-b3a2-1098-7654-321fedcba098',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Transfers'],
    }),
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
    validator('json', toStandardSchemaV1(IndicativeQuoteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pay/fields',
    describeRoute({
      summary: 'Check transfer field requirements',
      operationId: 'getPaymentRequirements',
      description:
        'Retrieve the list of conditionally required or applicable fields for a specific transfer destination together with their constraints.\n\n:::note [Note]\nThis feature is not available in Sandbox.\n:::\n\nWhen creating a payment via the [`/pay` endpoint](https://developer.revolut.com/docs/api/business#create-payment), certain fields (such as `transfer_reason_code`, `charge_bearer`, or `exchange_reason_code`) become required or applicable depending on the source account, destination corridor, and business profile.\nThis read-only endpoint allows you to discover these contextual fields dynamically, along with their validation rules and available options.\n\n:::tip\nA **destination corridor** is a specific combination of bank country and currency representing a supported payment destination (e.g. GBP to GB, USD to US).\n:::\n\nOnly the fields relevant to the specific context are returned.\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\n\nFor more details, see the guides: **Check transfer field requirements** section in [Bank transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers#check-transfer-field-requirements) or [Card transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers#check-transfer-field-requirements).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payments | Write | `payments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'PAY'] }],
      responses: {
        '200': {
          description:
            'The applicable and conditionally required fields for the specified transfer destination',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentRequirementsResponseSchema)),
              examples: {
                swift_payment: {
                  summary: 'SWIFT payment - charge bearer applicable, reference required',
                  value: {
                    fields: [
                      { name: 'reference', required: true, validation: { max_length: 140 } },
                      {
                        name: 'charge_bearer',
                        required: false,
                        options: [
                          { value: 'shared', default: true },
                          { value: 'debtor' },
                          { value: 'prefer_debtor' },
                        ],
                      },
                    ],
                  },
                },
                inr_payment: {
                  summary:
                    'INR payment - transfer reason required, reference capped at 30 characters',
                  value: {
                    fields: [
                      { name: 'reference', required: true, validation: { max_length: 30 } },
                      {
                        name: 'transfer_reason_code',
                        required: true,
                        options: [
                          { value: 'advertising' },
                          { value: 'advisor_fees' },
                          { value: 'construction' },
                          { value: 'exports' },
                          { value: 'goods' },
                          { value: 'insurance_claims' },
                          { value: 'other_fees' },
                          { value: 'personal_transfer' },
                          { value: 'property_rental' },
                          { value: 'royalties' },
                          { value: 'services' },
                          { value: 'travel' },
                        ],
                      },
                    ],
                  },
                },
                swiss_qr_payment: {
                  summary: 'Swiss QR payment - strict reference validation with regex',
                  value: {
                    fields: [
                      {
                        name: 'reference',
                        required: true,
                        validation: {
                          min_length: 27,
                          max_length: 27,
                          regex: {
                            pattern: '\\d{27}',
                            description: 'Value should be numbers only',
                          },
                        },
                      },
                      {
                        name: 'charge_bearer',
                        required: false,
                        options: [{ value: 'shared' }, { value: 'debtor', default: true }],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nFor example:\n- the request is invalid (e.g. malformed body, validation failure)\n- both `account_id` and `card_id` are provided in `receiver` (only one of these values can be provided in a single request)',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid request',
                  value: {
                    code: 2101,
                    message: 'Invalid request (malformed body, validation failure)',
                  },
                },
                multiple_receiver_methods: {
                  summary: 'Both account_id and card_id provided',
                  value: {
                    code: 3000,
                    message: 'Both account_id and card_id provided in receiver',
                  },
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not found\n\nReturned when the specified counterparty, account, or card was not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                counterparty_not_found: {
                  summary: 'Counterparty, account, or card not found',
                  value: {
                    code: 3006,
                    message: 'The specified counterparty, account, or card was not found',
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
      tags: ['Transfers'],
    }),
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
    validator('json', toStandardSchemaV1(PaymentRequirementsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
