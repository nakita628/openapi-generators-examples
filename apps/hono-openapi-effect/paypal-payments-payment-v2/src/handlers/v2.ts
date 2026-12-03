import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  StandardHeaderSchemaSchema,
  ErrorSchema,
  Authorization2Schema,
  CaptureRequestSchema,
  Capture2Schema,
  ReauthorizeRequestSchema,
  RefundRequestSchema,
  RefundSchema,
  GuidSchema,
  FindEligibleMethodsRequestSchema,
  FindEligibleMethodsResponseSchema,
  DefaultResponseResponse,
  _401ErrorResponseResponse,
  _403ErrorResponseResponse,
  _404ErrorResponseResponse,
  _500ErrorResponseResponse,
  _204ResponseResponse,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/payments/authorizations/:authorization_id',
    describeRoute({
      operationId: 'authorizations.get',
      summary: 'Show details for authorized payment',
      description: 'Shows details for an authorized payment, by ID.',
      tags: ['authorizations'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/payment/authcapture'] }],
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows authorization details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Authorization2Schema)),
              examples: {
                authorizations_get: {
                  summary: 'Show Authorized Payment Details',
                  description: 'Shows details for an authorized payment, by ID.',
                  value: {
                    id: '0VF52814937998046',
                    status: 'CREATED',
                    amount: { value: '10.99', currency_code: 'USD' },
                    invoice_id: 'INVOICE-123',
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    payee: { email_address: 'merchant@example.com', merchant_id: '7KNGBPH2U58GQ' },
                    expiration_time: '2017-10-10T23:23:45Z',
                    create_time: '2017-09-11T23:23:45Z',
                    update_time: '2017-09-11T23:23:45Z',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/0VF52814937998046',
                      },
                      {
                        rel: 'capture',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/0VF52814937998046/capture',
                      },
                      {
                        rel: 'void',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/0VF52814937998046/void',
                      },
                      {
                        rel: 'reauthorize',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/0VF52814937998046/reauthorize',
                      },
                    ],
                  },
                },
                authorizations_get_with_supplementary_data: {
                  summary: 'Show Authorized Payment Details',
                  description: 'Shows details for an authorized payment, by ID.',
                  value: {
                    id: '0T620041CK889853A',
                    status: 'CREATED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    invoice_id: 'OrderInvoice-23_10_2024_12_27_32_pm',
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    supplementary_data: { related_ids: { order_id: '25M43554V9523650M' } },
                    payee: { email_address: 'merchant@example.com', merchant_id: 'YXZY75W2GKDQE' },
                    expiration_time: '2024-11-21T17:27:36Z',
                    create_time: '2024-10-23T17:27:36Z',
                    update_time: '2024-10-23T17:27:36Z',
                    links: [
                      {
                        href: 'https://api-m.sandbox.paypal.com/v2/payments/authorizations/0T620041CK889853A',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.sandbox.paypal.com/v2/payments/authorizations/0T620041CK889853A/capture',
                        rel: 'capture',
                        method: 'POST',
                      },
                      {
                        href: 'https://api-m.sandbox.paypal.com/v2/payments/authorizations/0T620041CK889853A/void',
                        rel: 'void',
                        method: 'POST',
                      },
                      {
                        href: 'https://api-m.sandbox.paypal.com/v2/payments/authorizations/0T620041CK889853A/reauthorize',
                        rel: 'reauthorize',
                        method: 'POST',
                      },
                      {
                        href: 'https://api-m.sandbox.paypal.com/v2/checkout/orders/25M43554V9523650M',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/capture',
    describeRoute({
      operationId: 'authorizations.capture',
      summary: 'Capture authorized payment',
      description: 'Captures an authorized payment, by ID.',
      tags: ['authorizations'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/payment/authcapture'] }],
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows captured payment details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Capture2Schema)),
              examples: {
                authorizations_capture_200_idempotent_response: {
                  summary: 'Capture Authorized Payment - 200 idempotent response',
                  description: 'Captures an authorized payment, by ID.',
                  value: {
                    id: '23T524207X938445J',
                    amount: { currency_code: 'USD', value: '100.00' },
                    final_capture: false,
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    seller_receivable_breakdown: {
                      gross_amount: { currency_code: 'USD', value: '1.00' },
                      paypal_fee: { currency_code: 'USD', value: '0.52' },
                      net_amount: { currency_code: 'USD', value: '0.48' },
                      exchange_rate: {},
                    },
                    invoice_id: 'OrderInvoice-10_10_2024_12_58_20_pm',
                    status: 'COMPLETED',
                    create_time: '2024-10-14T21:29:26Z',
                    update_time: '2024-10-14T21:29:26Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/23T524207X938445J',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/23T524207X938445J/refund',
                        rel: 'refund',
                        method: 'POST',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/6DR965477U7140544',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '201': {
          description:
            'A successful request returns the HTTP <code>201 Created</code> status code and a JSON response body that shows captured payment details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Capture2Schema)),
              examples: {
                authorizations_capture: {
                  summary: 'Capture Authorized Payment',
                  description: 'Captures an authorized payment, by ID.',
                  value: {
                    id: '2GG279541U471931P',
                    status: 'COMPLETED',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/captures/2GG279541U471931P',
                      },
                      {
                        rel: 'refund',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/captures/2GG279541U471931P/refund',
                      },
                      {
                        rel: 'up',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/0VF52814937998046',
                      },
                    ],
                  },
                },
                authorizations_capture_empty_request: {
                  summary: 'Capture Authorized Payment with an empty request',
                  description: 'Captures an authorized payment, by ID.',
                  value: {
                    id: '7TK53561YB803214S',
                    amount: { currency_code: 'USD', value: '100.00' },
                    final_capture: true,
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    seller_receivable_breakdown: {
                      gross_amount: { currency_code: 'USD', value: '100.00' },
                      paypal_fee: { currency_code: 'USD', value: '3.98' },
                      net_amount: { currency_code: 'USD', value: '96.02' },
                      exchange_rate: {},
                    },
                    invoice_id: 'OrderInvoice-10_10_2024_12_58_20_pm',
                    status: 'PENDING',
                    status_details: { reason: 'OTHER' },
                    create_time: '2024-10-14T21:37:10Z',
                    update_time: '2024-10-14T21:37:10Z',
                    links: [
                      {
                        href: 'https://api.msmaster.qa.paypal.com/v2/payments/captures/7TK53561YB803214S',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.msmaster.qa.paypal.com/v2/payments/captures/7TK53561YB803214S/refund',
                        rel: 'refund',
                        method: 'POST',
                      },
                      {
                        href: 'https://api.msmaster.qa.paypal.com/v2/payments/authorizations/6DR965477U7140544',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                },
                authorizations_capture_with_prefer_header: {
                  summary: 'Capture Authorized Payment with Prefer Request Header',
                  description:
                    'Captures an authorized payment, by ID. Includes the `Prefer` request header.',
                  value: {
                    id: '2GG279541U471931P',
                    status: 'COMPLETED',
                    status_details: {},
                    amount: { value: '10.99', currency_code: 'USD' },
                    final_capture: true,
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    seller_receivable_breakdown: {
                      gross_amount: { value: '10.99', currency_code: 'USD' },
                      paypal_fee: { value: '0.33', currency_code: 'USD' },
                      net_amount: { value: '10.66', currency_code: 'USD' },
                    },
                    invoice_id: 'INV-123',
                    create_time: '2017-09-11T23:24:01Z',
                    update_time: '2017-09-11T23:24:01Z',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/captures/2GG279541U471931P',
                      },
                      {
                        rel: 'refund',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/captures/2GG279541U471931P/refund',
                      },
                      {
                        rel: 'up',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/0VF52814937998046',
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
            'The request failed because it is not well-formed or is syntactically incorrect or violates schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                authorizations_capture_400_validation_error: {
                  summary: 'Capture Authorized Payment - 400 Bad Request - Validation Error',
                  description:
                    'This code sample attempts to capture an authorized payment but the request fails because a validation error occurred.',
                  value: {
                    name: 'INVALID_REQUEST',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    debug_id: '90bff07028f7f',
                    details: [
                      {
                        field: '/invoice_id',
                        value:
                          'ABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZ_this_invoice_is_too_long',
                        issue: 'INVALID_STRING_MAX_LENGTH',
                        description: 'The value of a field is too long.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '409': {
          description: 'The server has detected a conflict while processing this request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                authorizations_capture_409_conflict: {
                  summary:
                    'Capture Authorized Payment - 409 Conflict - Operation in Progress Error',
                  description:
                    'This code sample attempts to capture an authorized payment but the request fails because a previous call for the given resource is in progress.',
                  value: {
                    name: 'RESOURCE_CONFLICT',
                    debug_id: 'b1d1f06c7246c',
                    message: 'The server has detected a conflict while processing this request.',
                    details: [
                      {
                        issue: 'PREVIOUS_REQUEST_IN_PROGRESS',
                        description:
                          'A previous request on this resource is currently in progress. Please wait for some time and try again. It is best to space out the initial and the subsequent request(s) to avoid receiving this error.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'The request failed because it is semantically incorrect or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                authorizations_capture_422_amount_limit_exceeded: {
                  summary:
                    'Capture Authorized Payment - 422 Unprocessable Entity - Requested Amount Exceeds Limit Error',
                  description:
                    'This code sample attempts to capture an authorized payment but the request fails because the requested amount exceeds the allowable limit.',
                  value: {
                    name: 'UNPROCCESSABLE_ENTITY',
                    message:
                      'The requested action could not be completed, is semantically incorrect, or failed business validation.',
                    debug_id: '90bff07028f7f',
                    details: [
                      {
                        field: '/amount/value',
                        value: '10.99',
                        issue: 'MAX_CAPTURE_AMOUNT_EXCEEDED',
                        description:
                          'Capture amount specified exceeded allowable limit. You can only capture up to the original authorization amount.',
                        location: 'body',
                      },
                    ],
                  },
                },
                authorizations_capture_422_expired: {
                  summary:
                    'Capture Authorized Payment - 422 Unprocessable Entity - Authorization Expired Error',
                  description:
                    'This code sample attempts to capture an authorized payment but the request fails because the authorization expired.',
                  value: {
                    name: 'UNPROCCESSABLE_ENTITY',
                    message:
                      'The requested action could not be completed, is semantically incorrect, or failed business validation.',
                    debug_id: '90bff07028f7f',
                    details: [
                      {
                        issue: 'AUTHORIZATION_EXPIRED',
                        description: 'The authorization has expired.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description: 'A unique ID identifying the request header for idempotency purposes.',
            }),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/reauthorize',
    describeRoute({
      operationId: 'authorizations.reauthorize',
      summary: 'Reauthorize authorized payment',
      description:
        'Reauthorizes an authorized PayPal account payment, by ID. To ensure that funds are still available, reauthorize a payment after its initial three-day honor period expires. Within the 29-day authorization period, you can issue multiple re-authorizations after the honor period expires.<br/><br/>If 30 days have transpired since the date of the original authorization, you must create an authorized payment instead of reauthorizing the original authorized payment.<br/><br/>A reauthorized payment itself has a new honor period of three days.<br/><br/>You can reauthorize an authorized payment from 4 to 29 days after the 3-day honor period. The allowed amount depends on context and geography, for example in US it is up to 115% of the original authorized amount, not to exceed an increase of $75 USD.<br/><br/>Supports only the `amount` request parameter.',
      tags: ['authorizations'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/payment/authcapture'] }],
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows the reauthorized payment details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Authorization2Schema)),
              examples: {
                authorizations_reauthorize_200_idempotent_response: {
                  summary: 'Reauthorize Authorized Payment - 200 idempotent response',
                  description:
                    'Reauthorizes an authorized payment, by ID. The honor period for the authorized payment has expired.',
                  value: {
                    id: '8AA831015G517922L',
                    status: 'CREATED',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L',
                      },
                      {
                        rel: 'capture',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L/capture',
                      },
                      {
                        rel: 'void',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L/void',
                      },
                      {
                        rel: 'reauthorize',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L/reauthorize',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '201': {
          description:
            'A successful request returns the HTTP <code>201 Created</code> status code and a JSON response body that shows the reauthorized payment details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Authorization2Schema)),
              examples: {
                authorizations_reauthorize: {
                  summary: 'Reauthorize Authorized Payment',
                  description:
                    'Reauthorizes an authorized payment, by ID. The honor period for the authorized payment has expired.',
                  value: {
                    id: '8AA831015G517922L',
                    status: 'CREATED',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L',
                      },
                      {
                        rel: 'capture',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L/capture',
                      },
                      {
                        rel: 'void',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L/void',
                      },
                      {
                        rel: 'reauthorize',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L/reauthorize',
                      },
                    ],
                  },
                },
                authorizations_reauthorize_empty_request: {
                  summary: 'Reauthorize Authorized Payment with an empty request',
                  description:
                    'Reauthorizes an authorized payment, by ID. The honor period for the authorized payment has expired.',
                  value: {
                    id: '8AA831015G517922L',
                    status: 'CREATED',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api.paypal.com/v2/payments/authorizations/8AA831015G517922L',
                      },
                      {
                        rel: 'capture',
                        method: 'POST',
                        href: 'https://api.paypal.com/v2/payments/authorizations/8AA831015G517922L/capture',
                      },
                      {
                        rel: 'void',
                        method: 'POST',
                        href: 'https://api.paypal.com/v2/payments/authorizations/8AA831015G517922L/void',
                      },
                      {
                        rel: 'reauthorize',
                        method: 'POST',
                        href: 'https://api.paypal.com/v2/payments/authorizations/8AA831015G517922L/reauthorize',
                      },
                    ],
                  },
                },
                authorizations_reauthorize_with_prefer_header: {
                  summary: 'Reauthorize Authorized Payment with Prefer Request Header',
                  description:
                    'Reauthorizes an authorized payment, by ID. The honor period for the authorized payment has expired. Includes the `Prefer` request header.',
                  value: {
                    id: '8AA831015G517922L',
                    status: 'CREATED',
                    amount: { value: '10.99', currency_code: 'USD' },
                    invoice_id: 'INVOICE-123',
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    expiration_time: '2018-10-10T23:23:45Z',
                    create_time: '2018-09-11T23:23:45Z',
                    update_time: '2018-09-11T23:23:45Z',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L',
                      },
                      {
                        rel: 'capture',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L/capture',
                      },
                      {
                        rel: 'void',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L/void',
                      },
                      {
                        rel: 'reauthorize',
                        method: 'POST',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/8AA831015G517922L/reauthorize',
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
            'The request failed because it is not well-formed or is syntactically incorrect or violates schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                authorizations_reauthorize_400_validation_error: {
                  summary: 'Reauthorize Authorized Payment - 400 Bad Request - Validation Error',
                  description:
                    'This code sample attempts to reauthorize an authorized payment but the request fails due to a validation error.',
                  value: {
                    name: 'INVALID_REQUEST',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    debug_id: '90bff07028f7f',
                    details: [
                      {
                        field: '/amount/value',
                        value: '123456789012345678901234567890123',
                        issue: 'INVALID_STRING_MAX_LENGTH',
                        description: 'the value of a field is too long.',
                        location: 'body',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '422': {
          description:
            'The request failed because it either is semantically incorrect or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                authorizations_reauthorize_422_auth_currency_mismatch: {
                  summary:
                    'Reauthorize Authorized Payment - 422 Unprocessable Entity - Reauthorization Currency Mismatch',
                  description:
                    'This code sample attempts to reauthorize an authorized payment but the request fails because reauthorization currency does not matches with the original authorization currency.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: '90bff07028f7f',
                    details: [
                      {
                        issue: 'AUTH_CURRENCY_MISMATCH',
                        description:
                          'The currency specified during reauthorization should be the same as the currency specified in the original authorization. Please check the currency of the authorization for which you are trying to reauthorize and try again.',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/payments/v2/#error-AUTH_CURRENCY_MISMATCH',
                        rel: 'information_link',
                      },
                    ],
                  },
                },
                authorizations_reauthorize_422_inside_honor_period: {
                  summary:
                    'Reauthorize Authorized Payment - 422 Unprocessable Entity - Authorization in Honor Period Error',
                  description:
                    'This code sample attempts to reauthorize an authorized payment but the request fails because the authorization is still within the honor period.',
                  value: {
                    name: 'UNPROCCESSABLE_ENTITY',
                    message:
                      'The requested action could not be completed, is semantically incorrect, or failed business validation.',
                    debug_id: '90bff07028f7f',
                    details: [
                      {
                        issue: 'REAUTHORIZATION_TOO_SOON',
                        description:
                          'Re-authorization is not allowed within the three-day honor period.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description: 'A unique ID identifying the request header for idempotency purposes.',
            }),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReauthorizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/void',
    describeRoute({
      operationId: 'authorizations.void',
      summary: 'Void authorized payment',
      description:
        'Voids, or cancels, an authorized payment, by ID. You cannot void an authorized payment that has been fully captured.',
      tags: ['authorizations'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/payment/authcapture'] }],
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows authorization details. This response is returned when the Prefer header is set to return=representation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Authorization2Schema)),
              examples: {
                authorizations_void_200_idempotent_response: {
                  summary: 'Void Authorized Payment',
                  description:
                    'Voids an authorized PayPal account payment, by ID. You cannot void an authorized payment that has been fully captured.',
                  value: {
                    id: '5C908745JK343851U',
                    status: 'VOIDED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    invoice_id: 'OrderInvoice-10_10_2024_12_06_00_pm',
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    expiration_time: '2024-11-08T09:06:03-08:00',
                    create_time: '2024-10-10T10:06:03-07:00',
                    update_time: '2024-10-10T10:06:19-07:00',
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/authorizations/5C908745JK343851U',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '204': _204ResponseResponse,
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '409': {
          description:
            'The request failed because a previous call for the given resource is in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                authorizations_void_409_conflict: {
                  summary: 'Void Authorized Payment - 409 Conflict - Operation in Progress Error',
                  description:
                    'This code sample attempts to void an authorized payment but the request fails because a previous call for the given resource is in progress.',
                  value: {
                    name: 'RESOURCE_CONFLICT',
                    debug_id: 'b1d1f06c7246c',
                    message: 'The server has detected a conflict while processing this request.',
                    details: [
                      {
                        issue: 'PREVIOUS_REQUEST_IN_PROGRESS',
                        description:
                          'A previous request on this resource is currently in progress. Please wait for sometime and try again. It is best to space out the initial and the subsequent request(s) to avoid receiving this error.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'The request failed because it either is semantically incorrect or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                authorizations_void_422_already_captured: {
                  summary:
                    'Void Authorized Payment - 422 Unprocessable Entity - Authorization Previously Captured Error',
                  description:
                    'This code sample attempts to void an authorized payment but the request fails because has already been captured and cannot be voided.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: 'a7b0de7cb97ad',
                    details: [
                      {
                        issue: 'PREVIOUSLY_CAPTURED',
                        description:
                          'Authorization has been previously captured and cannot be voided.',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/payments/v2/#error-PREVIOUSLY_CAPTURED',
                        rel: 'information_link',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description: 'A unique ID identifying the request header for idempotency purposes.',
            }),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/captures/:capture_id',
    describeRoute({
      operationId: 'captures.get',
      summary: 'Show captured payment details',
      description: 'Shows details for a captured payment, by ID.',
      tags: ['captures'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/payment/authcapture'] }],
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows captured payment details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Capture2Schema)),
              examples: {
                capture_get_with_paypal_fee_receivable_currency: {
                  summary: 'Show Captured Payment Details',
                  description: 'Shows details for a captured payment, by ID.',
                  value: {
                    id: '74L756601X447022Y',
                    amount: { currency_code: 'USD', value: '100.00' },
                    final_capture: true,
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    seller_receivable_breakdown: {
                      gross_amount: { currency_code: 'USD', value: '100.00' },
                      paypal_fee: { currency_code: 'USD', value: '3.98' },
                      net_amount: { currency_code: 'USD', value: '96.02' },
                    },
                    invoice_id: 'OrderInvoice-23_10_2024_12_27_32_pm',
                    status: 'COMPLETED',
                    supplementary_data: {
                      related_ids: {
                        order_id: '25M43554V9523650M',
                        authorization_id: '0T620041CK889853A',
                      },
                    },
                    payee: { email_address: 'merchant@example.com', merchant_id: 'YXZY75W2GKDQE' },
                    create_time: '2024-10-23T20:55:19Z',
                    update_time: '2024-10-23T20:55:19Z',
                    links: [
                      {
                        href: 'https://api-m.sandbox.paypal.com/v2/payments/captures/74L756601X447022Y',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.sandbox.paypal.com/v2/payments/captures/74L756601X447022Y/refund',
                        rel: 'refund',
                        method: 'POST',
                      },
                      {
                        href: 'https://api-m.sandbox.paypal.com/v2/payments/authorizations/0T620041CK889853A',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capture_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(StandardHeaderSchemaSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/captures/:capture_id/refund',
    describeRoute({
      operationId: 'captures.refund',
      summary: 'Refund captured payment',
      description:
        'Refunds a captured payment, by ID. For a full refund, include an empty payload in the JSON request body. For a partial refund, include an <code>amount</code> object in the JSON request body.',
      tags: ['captures'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/refund'] }],
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows refund details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefundSchema)),
              examples: {
                captures_refund_200_idempotent_response: {
                  summary: 'Refund Captured Payment - 200 idempotent response',
                  description:
                    'Refunds a captured payment, by ID. For a full refund, include an empty payload in the request body. For a partial refund, include an `amount` object.',
                  value: {
                    id: '0K35355239430361V',
                    amount: { currency_code: 'USD', value: '1.00' },
                    seller_payable_breakdown: {
                      gross_amount: { currency_code: 'USD', value: '1.00' },
                      paypal_fee: { currency_code: 'USD', value: '0.00' },
                      net_amount: { currency_code: 'USD', value: '1.00' },
                      total_refunded_amount: { currency_code: 'USD', value: '11.00' },
                    },
                    invoice_id: 'RefundInvoice-14_10_2024_4_58_32_pm',
                    custom_id: 'RefundCustom-14_10_2024_4_58_32_pm',
                    status: 'COMPLETED',
                    create_time: '2024-10-14T14:58:34-07:00',
                    update_time: '2024-10-14T14:58:34-07:00',
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/refunds/0K35355239430361V',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.paypal.com/v2/payments/captures/7TK53561YB803214S',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '201': {
          description:
            'A successful request returns the HTTP <code>201 Created</code> status code and a JSON response body that shows refund details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefundSchema)),
              examples: {
                captures_refund_empty_request: {
                  summary: 'Refund Captured Payment with an empty request',
                  description:
                    'Refunds a captured payment, by ID. For a full refund, include an empty payload in the request body. For a partial refund, include an `amount` object.',
                  value: {
                    id: '58K15806CS993444T',
                    amount: { currency_code: 'USD', value: '89.00' },
                    seller_payable_breakdown: {
                      gross_amount: { currency_code: 'USD', value: '89.00' },
                      paypal_fee: { currency_code: 'USD', value: '0.00' },
                      net_amount: { currency_code: 'USD', value: '89.00' },
                      total_refunded_amount: { currency_code: 'USD', value: '100.00' },
                    },
                    invoice_id: 'OrderInvoice-10_10_2024_12_58_20_pm',
                    status: 'COMPLETED',
                    create_time: '2024-10-14T15:03:29-07:00',
                    update_time: '2024-10-14T15:03:29-07:00',
                    links: [
                      {
                        href: 'https://api.msmaster.qa.paypal.com/v2/payments/refunds/58K15806CS993444T',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.msmaster.qa.paypal.com/v2/payments/captures/7TK53561YB803214S',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                },
                captures_refund_with_prefer_header: {
                  summary: 'Refund Captured Payment',
                  description:
                    'Refunds a captured payment, by ID. For a full refund, include an empty payload in the request body. For a partial refund, include an `amount` object.',
                  value: {
                    id: '1JU08902781691411',
                    amount: { value: '10.99', currency_code: 'USD' },
                    status: 'COMPLETED',
                    note: 'Defective product',
                    seller_payable_breakdown: {
                      gross_amount: { value: '10.99', currency_code: 'USD' },
                      paypal_fee: { value: '0', currency_code: 'USD' },
                      net_amount: { value: '10.99', currency_code: 'USD' },
                      total_refunded_amount: { value: '10.99', currency_code: 'USD' },
                    },
                    invoice_id: 'INVOICE-123',
                    create_time: '2018-09-11T23:24:19Z',
                    update_time: '2018-09-11T23:24:19Z',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/refunds/1JU08902781691411',
                      },
                      {
                        rel: 'up',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/captures/2GG279541U471931P',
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
            'The request failed because it is not well-formed or is syntactically incorrect or violates schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                capture_refund_400_invalid_request: {
                  summary: 'Refund Captured Payment - 400 Bad Request - Validation Error',
                  description:
                    'This code sample attempts to refund a captured payment, but the request fails because a validation error occurred.',
                  value: {
                    name: 'INVALID_REQUEST',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema',
                    debug_id: '78916e688cf7f',
                    details: [
                      {
                        issue: 'INVALID_STRING_LENGTH',
                        field: '/invoice_id',
                        value:
                          'Fm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinqFm67fYiinq',
                        description: 'The value of a field is either too short or too long.',
                        location: 'body',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/payments/v2/#error-INVALID_STRING_LENGTH',
                        rel: 'information_link',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '409': {
          description:
            'The request failed because a previous call for the given resource is in progress.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                captures_refund_409_conflict: {
                  summary: 'Refund Captured Payment - 409 Conflict - Operation in Progress Error',
                  description:
                    'This code sample attempts to refund a captured payment but the request fails because a previous call for the given resource is in progress.',
                  value: {
                    name: 'RESOURCE_CONFLICT',
                    debug_id: 'b1d1f06c7246c',
                    message: 'The server has detected a conflict while processing this request.',
                    details: [
                      {
                        issue: 'PREVIOUS_REQUEST_IN_PROGRESS',
                        description:
                          'A previous request on this resource is currently in progress. Please wait for some time and try again. It is best to space out the initial and the subsequent request(s) to avoid receiving this error.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'The request failed because it either is semantically incorrect or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                captures_refund_422_amount_exceeded: {
                  summary:
                    'Refund Captured Payment - 422 Unprocessable Entity - Refund Amount Exceeded Error',
                  description:
                    'This code sample attempts to refund a captured payment, but the request fails because the refund amount has exceeded the capture amount.',
                  value: {
                    name: 'UNPROCCESSABLE_ENTITY',
                    message:
                      'The requested action could not be completed, is semantically incorrect, or failed business validation.',
                    debug_id: '90bff07028f7f',
                    details: [
                      {
                        issue: 'REFUND_AMOUNT_EXCEEDED',
                        description:
                          'The refund amount must be less than or equal to the capture amount that has not yet been refunded.',
                      },
                    ],
                  },
                },
                captures_refund_422_transaction_disputed: {
                  summary:
                    'Refund Captured Payment - 422 Unprocessable Entity - Capture Disputed Partial Refund Error',
                  description:
                    'This code sample attempts to partially refund a captured payment, but the request fails because the captured payment is currently under dispute.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: '90bff07028f7f',
                    details: [
                      {
                        issue: 'TRANSACTION_DISPUTED',
                        description:
                          'Partial refunds cannot be offered at this time because there is an open case on this transaction. Visit the PayPal Resolution Center to review this case.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capture_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description: 'A unique ID identifying the request header for idempotency purposes.',
            }),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/find-eligible-methods',
    describeRoute({
      operationId: 'find.eligible.methods',
      summary: 'Find a list of eligible payment methods.',
      description: 'Get a list of eligible payment methods based on the input parameters provided.',
      tags: ['find-eligible-methods'],
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/payments/realtimepayment',
            'https://uri.paypal.com/services/payments/payments-ready',
            'Braintree:PaymentsReady',
            'https://uri.paypal.com/services/payments/client-payments-eligibility',
          ],
        },
      ],
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that provides list of eligibile payments.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FindEligibleMethodsResponseSchema)),
              examples: {
                find_eligible_payment_methods_exclude_payment_sources: {
                  summary: 'Eligible Payment Methods - Exclude listed payment methods',
                  description: 'Eligible Payment Methods - Exclude listed payment methods',
                  value: { eligible_methods: { venmo: { can_be_vaulted: true } } },
                },
                find_eligible_payment_methods_for_partner_with_multiple_seller_purchase: {
                  summary:
                    'Eligible Payment Methods for a customer who is purchasing from multiple sellers',
                  description:
                    'Eligible Payment Methods for a customer who is purchasing from multiple sellers.',
                  value: { eligible_methods: { paypal: { can_be_vaulted: true } } },
                },
                find_eligible_payment_methods_merchant_sharing_user_agent_instead_of_channel: {
                  summary: 'Eligible Payment Methods with User-Agent header',
                  description:
                    'Eligible Payment Methods for merchant sharing User-Agent instead of channel.',
                  value: {
                    eligible_methods: {
                      paypal: { can_be_vaulted: true },
                      venmo: { can_be_vaulted: true },
                    },
                  },
                },
                find_eligible_payment_methods_not_requiring_payment_tokens: {
                  summary: 'Eligible Payment Methods without payment token information',
                  description: 'Eligible Payment Methods without payment token information.',
                  value: {
                    eligible_methods: {
                      paypal: { can_be_vaulted: true },
                      venmo: { can_be_vaulted: true },
                      paypal_pay_later: { can_be_vaulted: false },
                    },
                  },
                },
                find_eligible_payment_methods_with_account_details_searchedBy_email_only_honey_account_found:
                  {
                    summary: 'Customer recognition using customer email and phone number',
                    description:
                      'Eligible payment methods along with PayPal and Venmo account confirmation for merchants sharing customer email and phone number.',
                    value: {
                      eligible_methods: {
                        paypal: {
                          can_be_vaulted: true,
                          eligible_in_paypal_network: true,
                          recommended: false,
                        },
                        venmo: {
                          can_be_vaulted: true,
                          eligible_in_paypal_network: true,
                          recommended: false,
                        },
                      },
                    },
                  },
                find_eligible_payment_methods_with_account_details_searchedBy_email_phone_only_paypal_account_found:
                  {
                    summary: 'Customer recognition using customer email and phone number',
                    description:
                      'Eligible payment methods along with PayPal and Venmo account confirmation for merchants sharing customer email and phone number.',
                    value: {
                      eligible_methods: {
                        paypal: {
                          can_be_vaulted: true,
                          eligible_in_paypal_network: true,
                          recommended: true,
                          recommended_priority: 1,
                        },
                        venmo: {
                          can_be_vaulted: true,
                          eligible_in_paypal_network: true,
                          recommended: false,
                        },
                      },
                    },
                  },
                find_eligible_payment_methods_with_account_details_searchedBy_email_phone_only_venmo_account_found:
                  {
                    summary: 'Customer recognition using customer email and phone number',
                    description:
                      'Eligible payment methods along with PayPal and Venmo account confirmation for merchants sharing customer email and phone number.',
                    value: {
                      eligible_methods: {
                        paypal: {
                          can_be_vaulted: true,
                          eligible_in_paypal_network: true,
                          recommended: false,
                        },
                        venmo: {
                          can_be_vaulted: true,
                          eligible_in_paypal_network: true,
                          recommended: true,
                          recommended_priority: 1,
                        },
                      },
                    },
                  },
                find_eligible_payment_methods_with_account_details_searchedBy_email_phone_paypal_venmo_accounts_found:
                  {
                    summary: 'Customer recognition using customer email and phone number',
                    description:
                      'Eligible payment methods along with PayPal and Venmo account confirmation for merchants sharing customer email and phone number.',
                    value: {
                      eligible_methods: {
                        paypal: {
                          can_be_vaulted: true,
                          eligible_in_paypal_network: true,
                          recommended: true,
                          recommended_priority: 1,
                        },
                        venmo: {
                          can_be_vaulted: true,
                          eligible_in_paypal_network: true,
                          recommended: false,
                        },
                      },
                    },
                  },
                find_eligible_payment_methods_with_payment_tokens: {
                  summary: 'Eligible Payment Methods - with payment tokens',
                  description:
                    'Eligible Payment Methods for merchant with payment token information.',
                  value: {
                    eligible_methods: {
                      paypal: { can_be_vaulted: true },
                      venmo: { can_be_vaulted: true },
                    },
                    payment_tokens: [
                      {
                        id: 'fgh6561t',
                        payment_source: { paypal: { email_address: 'john.doe@example.com' } },
                        links: [
                          {
                            rel: 'self',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/fgh656',
                            method: 'GET',
                          },
                          {
                            rel: 'delete',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/fgh656',
                            method: 'DELETE',
                          },
                        ],
                      },
                      {
                        id: 'hg654s1t',
                        payment_source: { venmo: { user_name: 'johndoe' } },
                        links: [
                          {
                            rel: 'self',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/hg654s',
                            method: 'GET',
                          },
                          {
                            rel: 'delete',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/hg654s',
                            method: 'DELETE',
                          },
                        ],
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
            'The request failed because it is not well-formed or is syntactically incorrect or violates schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                find_eligible_payment_methods_400_with_invalid_schema: {
                  summary: 'Eligible Payment Methods - 400 Invalid Request.',
                  description:
                    "This request attempts to get payment methods but the request fails as it has invalid length (3 instead of 2) for customer's country_code.",
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema',
                    details: [
                      {
                        field: '/customer/country_code',
                        value: 'USA',
                        location: 'body',
                        issue: 'INVALID_STRING_LENGTH',
                        description: 'The value of a field is either too short or too long.',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/payments/v2/#errors',
                        rel: 'information_link',
                        method: 'GET',
                        encType: 'application/json',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '422': {
          description:
            'The request failed because it either is semantically incorrect or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                find_eligible_payment_methods_422_invalid_currency_code: {
                  summary: 'Eligible Payment Methods - 422 Unprocessable Entity',
                  description:
                    "This request attempts to get payment methods but the request fails because the currency code passed doesn't exist.",
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: '90bff07028f7f',
                    details: [
                      {
                        field: '/purchase_units/amount/currency_code',
                        value: 'III',
                        issue: 'INVALID_CURRENCY_CODE',
                        description:
                          'Currency code is invalid. Please refer https://developer.paypal.com/docs/integration/direct/rest/currency-codes/ for list of supported currency codes.',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/payments/v2/#errors',
                        rel: 'information_link',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
          'user-agent': Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FindEligibleMethodsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/refunds/:refund_id',
    describeRoute({
      operationId: 'refunds.get',
      summary: 'Show refund details',
      description: 'Shows details for a refund, by ID.',
      tags: ['refunds'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/refund'] }],
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that shows refund details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefundSchema)),
              examples: {
                refunds_get_platform_fees: {
                  summary: 'Show Refund Details with Platform Fees',
                  description: 'Shows details for a refund, by ID, with platform fees.',
                  value: {
                    id: '1JU08902781691411',
                    amount: { value: '10.99', currency_code: 'USD' },
                    status: 'COMPLETED',
                    note: 'Defective product',
                    seller_payable_breakdown: {
                      gross_amount: { value: '10.99', currency_code: 'USD' },
                      paypal_fee: { value: '0.33', currency_code: 'USD' },
                      platform_fees: [
                        {
                          amount: { currency_code: 'USD', value: '1.00' },
                          payee: { email_address: 'fee@example.com' },
                        },
                      ],
                      net_amount: { value: '9.66', currency_code: 'USD' },
                      total_refunded_amount: { value: '10.99', currency_code: 'USD' },
                    },
                    invoice_id: 'INVOICE-123',
                    create_time: '2018-09-11T23:24:19Z',
                    update_time: '2018-09-11T23:24:19Z',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/refunds/1JU08902781691411',
                      },
                      {
                        rel: 'up',
                        method: 'GET',
                        href: 'https://api-m.paypal.com/v2/payments/captures/2GG279541U471931P',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refund_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
