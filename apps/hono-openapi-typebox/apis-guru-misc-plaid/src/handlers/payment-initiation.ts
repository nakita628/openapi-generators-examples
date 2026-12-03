import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaymentInitiationConsentCreateRequestSchema,
  PaymentInitiationConsentCreateResponseSchema,
  PaymentInitiationConsentGetRequestSchema,
  PaymentInitiationConsentGetResponseSchema,
  PaymentInitiationConsentPaymentExecuteRequestSchema,
  PaymentInitiationConsentPaymentExecuteResponseSchema,
  PaymentInitiationConsentRevokeRequestSchema,
  PaymentInitiationConsentRevokeResponseSchema,
  PaymentInitiationPaymentCreateRequestSchema,
  PaymentInitiationPaymentCreateResponseSchema,
  PaymentInitiationPaymentGetRequestSchema,
  PaymentInitiationPaymentGetResponseSchema,
  PaymentInitiationPaymentListRequestSchema,
  PaymentInitiationPaymentListResponseSchema,
  PaymentInitiationPaymentReverseRequestSchema,
  PaymentInitiationPaymentReverseResponseSchema,
  PaymentInitiationPaymentTokenCreateRequestSchema,
  PaymentInitiationPaymentTokenCreateResponseSchema,
  PaymentInitiationRecipientCreateRequestSchema,
  PaymentInitiationRecipientCreateResponseSchema,
  PaymentInitiationRecipientGetRequestSchema,
  PaymentInitiationRecipientGetResponseSchema,
  PaymentInitiationRecipientListRequestSchema,
  PaymentInitiationRecipientListResponseSchema,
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
    '/payment_initiation/consent/create',
    describeRoute({
      description:
        'The `/payment_initiation/consent/create` endpoint is used to create a payment consent, which can be used to initiate payments on behalf of the user. Payment consents are created with `UNAUTHORISED` status by default and must be authorised by the user before payments can be initiated.\n\nConsents can be limited in time and scope, and have constraints that describe limitations for payments.',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationconsentcreate' },
      operationId: 'paymentInitiationConsentCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    consent_id: 'consent-id-production-feca8a7a-5491-4444-9999-f3062bb735d3',
                    request_id: '4ciYmmesdqSiUAB',
                    status: 'UNAUTHORISED',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentInitiationConsentCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create payment consent',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationConsentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/get',
    describeRoute({
      description:
        'The `/payment_initiation/consent/get` endpoint can be used to check the status of a payment consent, as well as to receive basic information such as recipient and constraints.',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationconsentget' },
      operationId: 'paymentInitiationConsentGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    consent_id: 'consent-id-production-feca8a7a-5491-4aef-9298-f3062bb735d3',
                    constraints: {
                      max_payment_amount: { currency: 'GBP', value: 100 },
                      periodic_amounts: [
                        {
                          alignment: 'CALENDAR',
                          amount: { currency: 'GBP', value: 300 },
                          interval: 'WEEK',
                        },
                      ],
                      valid_date_time: { from: '2021-12-25T11:12:13Z', to: '2022-12-31T15:26:48Z' },
                    },
                    created_at: '2021-10-30T15:26:48Z',
                    recipient_id: 'recipient-id-production-9b6b4679-914b-445b-9450-efbdb80296f6',
                    reference: 'ref-00001',
                    request_id: '4ciYuuesdqSiUAB',
                    scopes: ['ME_TO_ME'],
                    status: 'AUTHORISED',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentInitiationConsentGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get payment consent',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationConsentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/payment/execute',
    describeRoute({
      description:
        'The `/payment_initiation/consent/payment/execute` endpoint can be used to execute payments using payment consent.',
      externalDocs: {
        url: '/api/products/payment-initiation/#payment_initiationconsentpaymentexecute',
      },
      operationId: 'paymentInitiationConsentPaymentExecute',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    payment_id: 'payment-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    request_id: '4ciYccesdqSiUAB',
                    status: 'PAYMENT_STATUS_INITIATED',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(PaymentInitiationConsentPaymentExecuteResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Execute a single payment using consent',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationConsentPaymentExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/consent/revoke',
    describeRoute({
      description:
        'The `/payment_initiation/consent/revoke` endpoint can be used to revoke the payment consent. Once the consent is revoked, it is not possible to initiate payments using it.',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationconsentrevoke' },
      operationId: 'paymentInitiationConsentRevoke',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: '4ciYaaesdqSiUAB' } } },
              schema: resolver(toStandardSchemaV1(PaymentInitiationConsentRevokeResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Revoke payment consent',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationConsentRevokeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/create',
    describeRoute({
      description:
        'After creating a payment recipient, you can use the `/payment_initiation/payment/create` endpoint to create a payment to that recipient.  Payments can be one-time or standing order (recurring) and can be denominated in either EUR, GBP or other chosen [currency](https://plaid.com/docs/api/products/payment-initiation/#payment_initiation-payment-create-request-amount-currency).  If making domestic GBP-denominated payments, your recipient must have been created with BACS numbers. In general, EUR-denominated payments will be sent via SEPA Credit Transfer, GBP-denominated payments will be sent via the Faster Payments network and for non-Eurozone markets typically via the local payment scheme, but the payment network used will be determined by the institution. Payments sent via Faster Payments will typically arrive immediately, while payments sent via SEPA Credit Transfer or other local payment schemes will typically arrive in one business day.\n\nStanding orders (recurring payments) must be denominated in GBP and can only be sent to recipients in the UK. Once created, standing order payments cannot be modified or canceled via the API. An end user can cancel or modify a standing order directly on their banking application or website, or by contacting the bank. Standing orders will follow the payment rules of the underlying rails (Faster Payments in UK). Payments can be sent Monday to Friday, excluding bank holidays. If the pre-arranged date falls on a weekend or bank holiday, the payment is made on the next working day. It is not possible to guarantee the exact time the payment will reach the recipient’s account, although at least 90% of standing order payments are sent by 6am.\n\nIn the Development environment, payments must be below 5 GBP or other chosen [currency](https://plaid.com/docs/api/products/payment-initiation/#payment_initiation-payment-create-request-amount-currency). For details on any payment limits in Production, contact your Plaid Account Manager.',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationpaymentcreate' },
      operationId: 'paymentInitiationPaymentCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    payment_id: 'payment-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    request_id: '4ciYVmesrySiUAB',
                    status: 'PAYMENT_STATUS_INPUT_NEEDED',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentInitiationPaymentCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a payment',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/get',
    describeRoute({
      description:
        'The `/payment_initiation/payment/get` endpoint can be used to check the status of a payment, as well as to receive basic information such as recipient and payment amount. In the case of standing orders, the `/payment_initiation/payment/get` endpoint will provide information about the status of the overall standing order itself; the API cannot be used to retrieve payment status for individual payments within a standing order.',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationpaymentget' },
      operationId: 'paymentInitiationPaymentGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    amount: { currency: 'GBP', value: 100 },
                    bacs: {
                      account: '31926819',
                      account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                      sort_code: '601613',
                    },
                    iban: null,
                    last_status_update: '2019-11-06T21:10:52Z',
                    payment_expiration_time: '2019-11-06T21:25:52Z',
                    payment_id: 'payment-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    payment_token: 'payment-token-sandbox-c6a26505-42b4-46fe-8ecf-bf9edcafbebb',
                    recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                    reference: 'Account Funding 99744',
                    request_id: 'aEAQmewMzlVa1k6',
                    status: 'PAYMENT_STATUS_INPUT_NEEDED',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentInitiationPaymentGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get payment details',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/list',
    describeRoute({
      description:
        'The `/payment_initiation/payment/list` endpoint can be used to retrieve all created payments. By default, the 10 most recent payments are returned. You can request more payments and paginate through the results using the optional `count` and `cursor` parameters.',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationpaymentlist' },
      operationId: 'paymentInitiationPaymentList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    next_cursor: '2020-01-01T00:00:00Z',
                    payments: [
                      {
                        amount: { currency: 'GBP', value: 100 },
                        bacs: {
                          account: '31926819',
                          account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                          sort_code: '601613',
                        },
                        iban: null,
                        last_status_update: '2019-11-06T21:10:52Z',
                        payment_id: 'payment-id-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                        recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                        reference: 'Account Funding 99744',
                        status: 'PAYMENT_STATUS_INPUT_NEEDED',
                      },
                    ],
                    request_id: 'aEAQmewMzlVa1k6',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentInitiationPaymentListResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List payments',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/reverse',
    describeRoute({
      description:
        'Reverse a settled payment from a Plaid virtual account.\n\nThe original payment must be in a settled state to be refunded.\nTo refund partially, specify the amount as part of the request.\nIf the amount is not specified, the refund amount will be equal to all\nof the remaining payment amount that has not been refunded yet.\nIf the remaining amount is less than one unit of currency\n(e.g. 1 GBP or 1 EUR), the refund will fail.\n\nThe refund will go back to the source account that initiated the payment.\nThe original payment must have been initiated to a Plaid virtual account\nso that this account can be used to initiate the refund.\n',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationpaymentreverse' },
      operationId: 'paymentInitiationPaymentReverse',
      responses: {
        '200': {
          content: {
            'application/json': {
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
              schema: resolver(toStandardSchemaV1(PaymentInitiationPaymentReverseResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Reverse an existing payment',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentReverseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/payment/token/create',
    describeRoute({
      deprecated: true,
      description:
        'The `/payment_initiation/payment/token/create` endpoint has been deprecated. New Plaid customers will be unable to use this endpoint, and existing customers are encouraged to migrate to the newer, `link_token`-based flow. The recommended flow is to provide the `payment_id` to `/link/token/create`, which returns a `link_token` used to initialize Link.\n\nThe `/payment_initiation/payment/token/create` is used to create a `payment_token`, which can then be used in Link initialization to enter a payment initiation flow. You can only use a `payment_token` once. If this attempt fails, the end user aborts the flow, or the token expires, you will need to create a new payment token. Creating a new payment token does not require end user input.',
      externalDocs: { url: '/link/maintain-legacy-integration/#creating-a-payment-token' },
      operationId: 'createPaymentToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    payment_token: 'payment-token-sandbox-feca8a7a-5591-4aef-9297-f3062bb735d3',
                    payment_token_expiration_time: '2020-01-01T00:00:00Z',
                    request_id: '4ciYVmesrySiUAB',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(PaymentInitiationPaymentTokenCreateResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create payment token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationPaymentTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/create',
    describeRoute({
      description:
        'Create a payment recipient for payment initiation.  The recipient must be in Europe, within a country that is a member of the Single Euro Payment Area (SEPA) or a non-Eurozone country [supported](https://plaid.com/global) by Plaid. For a standing order (recurring) payment, the recipient must be in the UK.\n\nIt is recommended to use `bacs` in the UK and `iban` in EU.\n\nThe endpoint is idempotent: if a developer has already made a request with the same payment details, Plaid will return the same `recipient_id`.\n',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationrecipientcreate' },
      operationId: 'paymentInitiationRecipientCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentInitiationRecipientCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create payment recipient',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationRecipientCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/get',
    describeRoute({
      description: 'Get details about a payment recipient you have previously created.',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationrecipientget' },
      operationId: 'paymentInitiationRecipientGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    address: {
                      city: 'London',
                      country: 'GB',
                      postal_code: 'SE14 8JW',
                      street: ['96 Guild Street', '9th Floor'],
                    },
                    iban: 'GB29NWBK60161331926819',
                    name: 'Wonder Wallet',
                    recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentInitiationRecipientGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get payment recipient',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationRecipientGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_initiation/recipient/list',
    describeRoute({
      description:
        'The `/payment_initiation/recipient/list` endpoint list the payment recipients that you have previously created.',
      externalDocs: { url: '/api/products/payment-initiation/#payment_initiationrecipientlist' },
      operationId: 'paymentInitiationRecipientList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    recipients: [
                      {
                        address: {
                          city: 'London',
                          country: 'GB',
                          postal_code: 'SE14 8JW',
                          street: ['96 Guild Street', '9th Floor'],
                        },
                        iban: 'GB29NWBK60161331926819',
                        name: 'Wonder Wallet',
                        recipient_id: 'recipient-id-sandbox-9b6b4679-914b-445b-9450-efbdb80296f6',
                      },
                    ],
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentInitiationRecipientListResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List payment recipients',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentInitiationRecipientListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
