import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaymentInitiationRecipientCreateRequestSchema,
  PaymentInitiationRecipientCreateResponseSchema,
  PaymentInitiationPaymentReverseResponseSchema,
  PaymentInitiationRecipientGetRequestSchema,
  PaymentInitiationRecipientGetResponseSchema,
  PaymentInitiationRecipientListRequestSchema,
  PaymentInitiationRecipientListResponseSchema,
  PaymentInitiationPaymentCreateRequestSchema,
  PaymentInitiationPaymentReverseRequestSchema,
  PaymentInitiationPaymentCreateResponseSchema,
  PaymentInitiationPaymentGetRequestSchema,
  PaymentInitiationPaymentGetResponseSchema,
  PaymentInitiationPaymentTokenCreateRequestSchema,
  PaymentInitiationPaymentTokenCreateResponseSchema,
  PaymentInitiationConsentCreateRequestSchema,
  PaymentInitiationConsentCreateResponseSchema,
  PaymentInitiationConsentGetRequestSchema,
  PaymentInitiationConsentGetResponseSchema,
  PaymentInitiationConsentRevokeRequestSchema,
  PaymentInitiationConsentRevokeResponseSchema,
  PaymentInitiationConsentPaymentExecuteRequestSchema,
  PaymentInitiationConsentPaymentExecuteResponseSchema,
  PaymentInitiationPaymentListRequestSchema,
  PaymentInitiationPaymentListResponseSchema,
  PlaidErrorSchema,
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

export const paymentInitiationHandler = new Hono()
  .post(
    '/payment_initiation/recipient/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create payment recipient',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationrecipientcreate' },
      operationId: 'paymentInitiationRecipientCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationRecipientCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Create a payment recipient for payment initiation.  The recipient must be in Europe, within a country that is a member of the Single Euro Payments Area (SEPA) or a non-Eurozone country [supported](https://support.plaid.com/hc/en-us/articles/27895826947735-What-Plaid-products-are-supported-in-each-country-and-region) by Plaid. For a standing order (recurring) payment, the recipient must be in the UK.\n\nIt is recommended to use `bacs` in the UK and `iban` in EU.\n\nThe endpoint is idempotent: if a developer has already made a request with the same payment details, Plaid will return the same `recipient_id`.\n',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationRecipientCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/reverse',
    describeRoute({
      tags: ['plaid'],
      summary: 'Reverse an existing payment',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationpaymentreverse' },
      operationId: 'paymentInitiationPaymentReverse',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationPaymentReverseResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    refund_id:
                      'wallet-transaction-id-production-c5f8cd31-6cae-4cad-9b0d-f7c10be9cc4b',
                    request_id: 'HtlKzBX0fMeF7mU',
                    status: 'INITIATED',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Reverse a settled payment from a Plaid virtual account.\n\nThe original payment must be in a settled state to be refunded.\nTo refund partially, specify the amount as part of the request.\nIf the amount is not specified, the refund amount will be equal to all\nof the remaining payment amount that has not been refunded yet.\n\nThe refund will go back to the source account that initiated the payment.\nThe original payment must have been initiated to a Plaid virtual account\nso that this account can be used to initiate the refund.\n\nProviding counterparty information such as date of birth and address increases\nthe likelihood of refund being successful without human intervention.\n',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentReverseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get payment recipient',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationrecipientget' },
      operationId: 'paymentInitiationRecipientGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationRecipientGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                    name: 'Wonder Wallet',
                    iban: 'GB29NWBK60161331926819',
                    address: {
                      street: ['96 Guild Street', '9th Floor'],
                      city: 'London',
                      postal_code: 'SE14 8JW',
                      country: 'GB',
                    },
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description: 'Get details about a payment recipient you have previously created.',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationRecipientGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'List payment recipients',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationrecipientlist' },
      operationId: 'paymentInitiationRecipientList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationRecipientListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    recipients: [
                      {
                        recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                        name: 'Wonder Wallet',
                        iban: 'GB29NWBK60161331926819',
                        address: {
                          street: ['96 Guild Street', '9th Floor'],
                          city: 'London',
                          postal_code: 'SE14 8JW',
                          country: 'GB',
                        },
                      },
                    ],
                    next_cursor: 'YWJjMTIzIT8kKiYoKSctPUE',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/payment_initiation/recipient/list` endpoint lists the payment recipients that you have previously created.',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationRecipientListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create a payment',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationpaymentcreate' },
      operationId: 'paymentInitiationPaymentCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationPaymentCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    payment_id: 'payment-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    status: 'PAYMENT_STATUS_INPUT_NEEDED',
                    request_id: '4ciYVmesrySiUAB',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "After creating a payment recipient, you can use the `/payment_initiation/payment/create` endpoint to create a payment to that recipient.  Payments can be one-time or standing order (recurring) and can be denominated in EUR, GBP, or another chosen [currency](https://plaid.com/docs/api/products/payment-initiation/#payment_initiation-payment-create-request-amount-currency).  If making domestic GBP-denominated payments, your recipient must have been created with Bacs numbers. In general, EUR-denominated payments will be sent via SEPA Credit Transfer, GBP-denominated payments will be sent via the Faster Payments network and for non-Eurozone markets typically via the local payment scheme, but the payment network used will be determined by the institution. Payments sent via Faster Payments will typically arrive immediately, while payments sent via SEPA Credit Transfer or other local payment schemes will typically arrive in one business day.\n\nStanding orders (recurring payments) must be denominated in GBP and can only be sent to recipients in the UK. Once created, standing order payments cannot be modified or canceled via the API. An end user can cancel or modify a standing order directly on their banking application or website, or by contacting the bank. Standing orders will follow the payment rules of the underlying rails (Faster Payments in UK). Payments can be sent Monday to Friday, excluding bank holidays. If the pre-arranged date falls on a weekend or bank holiday, the payment is made on the next working day. It is not possible to guarantee the exact time the payment will reach the recipient's account, although at least 90% of standing order payments are sent by 6am.",
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/token/create',
    describeRoute({
      tags: ['plaid'],
      deprecated: true,
      summary: 'Create payment token',
      externalDocs: { url: '/link/maintain-legacy-integration/#creating-a-payment-token' },
      operationId: 'createPaymentToken',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(PaymentInitiationPaymentTokenCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    payment_token: 'payment-token-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    payment_token_expiration_time: '2020-01-01T00:00:00Z',
                    request_id: '4ciYVmesrySiUAB',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/payment_initiation/payment/token/create` endpoint has been deprecated. New Plaid customers will be unable to use this endpoint, and existing customers are encouraged to migrate to the newer, `link_token`-based flow. The recommended flow is to provide the `payment_id` to `/link/token/create`, which returns a `link_token` used to initialize Link.\n\nThe `/payment_initiation/payment/token/create` endpoint is used to create a `payment_token`, which can then be used in Link initialization to enter a payment initiation flow. You can only use a `payment_token` once. If this attempt fails, the end user aborts the flow, or the token expires, you will need to create a new payment token. Creating a new payment token does not require end user input.',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create payment consent',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationconsentcreate' },
      operationId: 'paymentInitiationConsentCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationConsentCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    consent_id:
                      'payment-consent-id-production-feca8a7a-5491-4444-9999-f3062bb735d3',
                    status: 'UNAUTHORISED',
                    request_id: '4ciYmmesdqSiUAB',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/payment_initiation/consent/create` endpoint is used to create a payment consent, which can be used to initiate payments on behalf of the user. Payment consents are created with `UNAUTHORISED` status by default and must be authorised by the user before payments can be initiated.\n\nConsents can be limited in time and scope, and have constraints that describe limitations for payments.',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationConsentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get payment consent',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationconsentget' },
      operationId: 'paymentInitiationConsentGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationConsentGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: '4ciYuuesdqSiUAB',
                    consent_id:
                      'payment-consent-id-production-feca8a7a-5491-4aef-9298-f3062bb735d3',
                    status: 'AUTHORISED',
                    created_at: '2021-10-30T15:26:48Z',
                    recipient_id: 'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                    reference: 'ref00001',
                    constraints: {
                      valid_date_time: { from: '2021-12-25T11:12:13Z', to: '2022-12-31T15:26:48Z' },
                      max_payment_amount: { currency: 'GBP', value: 100 },
                      periodic_amounts: [
                        {
                          amount: { currency: 'GBP', value: 300 },
                          interval: 'WEEK',
                          alignment: 'CALENDAR',
                        },
                      ],
                    },
                    type: 'SWEEPING',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/payment_initiation/consent/get` endpoint can be used to check the status of a payment consent, as well as to receive basic information such as recipient and constraints.',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationConsentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/revoke',
    describeRoute({
      tags: ['plaid'],
      summary: 'Revoke payment consent',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationconsentrevoke' },
      operationId: 'paymentInitiationConsentRevoke',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationConsentRevokeResponseSchema)),
              examples: { 'example-1': { value: { request_id: '4ciYaaesdqSiUAB' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/payment_initiation/consent/revoke` endpoint can be used to revoke the payment consent. Once the consent is revoked, it is not possible to initiate payments using it.',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationConsentRevokeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/payment/execute',
    describeRoute({
      tags: ['plaid'],
      summary: 'Execute a single payment using consent',
      externalDocs: {
        url: '/api/products/payment-initiation/#payment_initiationconsentpaymentexecute',
      },
      operationId: 'paymentInitiationConsentPaymentExecute',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(PaymentInitiationConsentPaymentExecuteResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    payment_id: 'payment-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    request_id: '4ciYccesdqSiUAB',
                    status: 'PAYMENT_STATUS_INITIATED',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/payment_initiation/consent/payment/execute` endpoint can be used to execute payments using payment consent.',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationConsentPaymentExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get payment details',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationpaymentget' },
      operationId: 'paymentInitiationPaymentGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationPaymentGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    payment_id: 'payment-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    reference: 'Account Funding 99744',
                    amount: { currency: 'GBP', value: 100 },
                    status: 'PAYMENT_STATUS_INITIATED',
                    last_status_update: '2019-11-06T21:10:52Z',
                    recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                    bacs: { account: '31926819', sort_code: '601613' },
                    end_to_end_id: 'sptch8cde8390bfd363888',
                    iban: null,
                    institution_id: null,
                    request_id: 'aEAQmewMzlVa1k6',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "The `/payment_initiation/payment/get` endpoint can be used to check the status of a payment, as well as to receive basic information such as recipient and payment amount. In the case of standing orders, the `/payment_initiation/payment/get` endpoint will provide information about the status of the overall standing order itself; the API cannot be used to retrieve payment status for individual payments within a standing order.\n\nPolling for status updates in Production is highly discouraged. Repeatedly calling `/payment_initiation/payment/get` to check a payment's status is unreliable and may trigger API rate limits. Only the `PAYMENT_STATUS_UPDATE` webhook should be used to receive real-time status updates in Production.",
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/list',
    describeRoute({
      tags: ['plaid'],
      summary: 'List payments',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationpaymentlist' },
      operationId: 'paymentInitiationPaymentList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentInitiationPaymentListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    payments: [
                      {
                        payment_id: 'payment-id-sandbox-feca8a7a-5581-4aef-9297-f3062bb735d3',
                        reference: 'Account Funding 99744',
                        amount: { currency: 'GBP', value: 100 },
                        status: 'PAYMENT_STATUS_EXECUTED',
                        last_status_update: '2019-11-06T21:10:52Z',
                        recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                        bacs: { account: '31926819', sort_code: '601613' },
                        iban: null,
                        end_to_end_id: 'sptch8cde8390bfd363888',
                      },
                    ],
                    next_cursor: '2020-01-01T00:00:00Z',
                    request_id: 'aEAQmewMzlVa1k6',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/payment_initiation/payment/list` endpoint can be used to retrieve all created payments. By default, the 10 most recent payments are returned. You can request more payments and paginate through the results using the optional `count` and `cursor` parameters.',
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
