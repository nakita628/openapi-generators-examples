import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  GuidSchema,
  StandardHeaderSchemaSchema,
  OrderRequestSchema,
  ErrorSchema,
  OrderSchema,
  PatchRequestSchema,
  ConfirmOrderRequestSchema,
  OrderAuthorizeRequestSchema,
  OrderAuthorizeResponseSchema,
  OrderCaptureRequestSchema,
  OrderTrackerRequestSchema,
  OrderUpdateCallbackRequestSchema,
  OrderUpdateCallbackResponseSchema,
  OrderUpdateCallbackErrorResponseSchema,
  DefaultResponseResponse,
  _401ErrorResponseResponse,
  _403ErrorResponseResponse,
  _500ErrorResponseResponse,
  _404ErrorResponseResponse,
  _204ResponseResponse,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/checkout/orders',
    describeRoute({
      operationId: 'orders.create',
      summary: 'Create order',
      description:
        'Creates an order. Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#create-order">Orders v2 errors</a>.</blockquote>',
      tags: ['orders'],
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/payments/payment',
            'https://uri.paypal.com/services/payments/orders/deprecating-jssdk-migration-for-limited-merchants',
          ],
        },
      ],
      responses: {
        '200': {
          description:
            'A successful response to an idempotent request returns the HTTP `200 OK` status code with a JSON response body that shows order details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
              examples: {
                '00_orders_create': {
                  summary:
                    'Create Order - PayPal Wallet as Payment Source, Resulting in PAYER_ACTION_REQUIRED Response',
                  description: 'Creates a new order. API caller receives payer-action link.',
                  value: {
                    id: '5O190127TN364715T',
                    payment_source: { paypal: {} },
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://www.paypal.com/checkoutnow?token=5O190127TN364715T',
                        rel: 'payer-action',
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
            'A successful request returns the HTTP `201 Created` status code and a JSON response body that includes by default a minimal response with the ID, status, and HATEOAS links. If you require the complete order resource representation, you must pass the <a href="https://developer.paypal.com/docs/api/orders/v2/#orders-create-header-parameters"><code>Prefer: return=representation</code> request header</a>. This header value is not the default.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
              examples: {
                orders_create_authorize_single_step_paypal_with_vault_id_and_stored_credentials_usage_pattern:
                  {
                    summary:
                      'Create and authorize an order for a PayPal wallet vaulted account holder passing a usage pattern indicator using stored credentials (Single Shot).',
                    description:
                      'Creates an order and authorizes payment with a PayPal wallet vault id as the payment source and a usage pattern (billing indicator) RECURRING_PREPAID passed using stored credentials.',
                    value: {
                      id: '8K832279M55989614',
                      payment_source: {
                        paypal: {
                          email_address: 'buyer@paypal.com',
                          account_id: 'XQHSN372NGSP2',
                          account_status: 'UNVERIFIED',
                          name: { given_name: 'Tom', surname: 'Business' },
                          phone_number: { national_number: '8127081430' },
                          address: { country_code: 'US' },
                        },
                      },
                      purchase_units: [
                        {
                          reference_id: 'default',
                          amount: { currency_code: 'USD', value: '100.00' },
                          payee: {
                            email_address: 'seller@paypal.com',
                            merchant_id: 'Q7C9N6S4YRQXG',
                          },
                          shipping: {
                            name: { full_name: 'Tom Business' },
                            address: {
                              address_line_1: '123 Fake St.',
                              admin_area_2: 'Baton Rouge',
                              admin_area_1: 'LA',
                              postal_code: '70802',
                              country_code: 'US',
                            },
                          },
                          payments: {
                            authorizations: [
                              {
                                status: 'CREATED',
                                id: '7X550106NA4440028',
                                amount: { currency_code: 'USD', value: '100.00' },
                                seller_protection: {
                                  status: 'ELIGIBLE',
                                  dispute_categories: ['UNAUTHORIZED_TRANSACTION'],
                                },
                                expiration_time: '2024-06-05T18:46:54Z',
                                links: [
                                  {
                                    href: 'https://api-m.paypal.com/v2/payments/authorizations/7X550106NA4440028',
                                    rel: 'self',
                                    method: 'GET',
                                  },
                                  {
                                    href: 'https://api-m.paypal.com/v2/payments/authorizations/7X550106NA4440028/capture',
                                    rel: 'capture',
                                    method: 'POST',
                                  },
                                  {
                                    href: 'https://api-m.paypal.com/v2/payments/authorizations/7X550106NA4440028/void',
                                    rel: 'void',
                                    method: 'POST',
                                  },
                                  {
                                    href: 'https://api-m.paypal.com/v2/checkout/orders/8K832279M55989614',
                                    rel: 'up',
                                    method: 'GET',
                                  },
                                ],
                                create_time: '2024-05-07T18:46:54Z',
                                update_time: '2024-05-07T18:46:54Z',
                              },
                            ],
                          },
                        },
                      ],
                      payer: {
                        name: { given_name: 'Tom', surname: 'Business' },
                        email_address: 'buyer@paypal.com',
                        payer_id: 'XQHSN372NGSP2',
                        phone: { phone_number: { national_number: '8127081430' } },
                        address: { country_code: 'US' },
                      },
                      create_time: '2024-05-07T18:46:15Z',
                      update_time: '2024-05-07T18:46:54Z',
                      links: [
                        {
                          href: 'https://api-m.paypal.com/v2/checkout/orders/8K832279M55989614',
                          rel: 'self',
                          method: 'GET',
                        },
                      ],
                    },
                  },
                orders_create_create_orders_with_shipping_type_pickup_in_store: {
                  summary: 'Create Order - Buy Online Pickup In Store Shipping Type',
                  description:
                    'Creates an order with minimal parameters and contains the Buy Online Pickup in Store-related fields.',
                  value: {
                    id: '4SP74185RW2405200',
                    purchase_units: [
                      {
                        reference_id: 'PUHF',
                        amount: { currency_code: 'USD', value: '50.00' },
                        payee: { email_address: 'merchant@example.com' },
                        shipping: {
                          address: {
                            address_line_1: '123 Townsend St',
                            address_line_2: 'Floor 6',
                            admin_area_2: 'San Francisco',
                            admin_area_1: 'CA',
                            postal_code: '94107',
                            country_code: 'US',
                          },
                          type: 'PICKUP_IN_STORE',
                        },
                      },
                    ],
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/4SP74185RW2405200',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://www.paypal.com/checkoutnow?token=4SP74185RW2405200',
                        rel: 'approve',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/4SP74185RW2405200',
                        rel: 'edit',
                        method: 'PATCH',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/4SP74185RW2405200/authorize',
                        rel: 'authorize',
                        method: 'POST',
                      },
                    ],
                  },
                },
                orders_create_simple: {
                  summary: 'Create Order - Minimal Request and Response',
                  description:
                    'Creates an order with only required parameters. By default, uses the minimal representation.',
                  value: {
                    id: '5O190127TN364715T',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://www.paypal.com/checkoutnow?token=5O190127TN364715T',
                        rel: 'approve',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                        rel: 'edit',
                        method: 'PATCH',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T/capture',
                        rel: 'capture',
                        method: 'POST',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '202': {
          description:
            'The request has been accepted for processing, but the processing has not been completed yet. The server returns the HTTP `202 Accepted` status code to indicate that the request is valid and will be handled asynchronously.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                create_400_bad_request: {
                  summary: 'Create Order - 400 Bad Request Error - Purchase Unit is Empty',
                  description:
                    'This code sample attempts to create an order with empty purchase units. The request fails.',
                  value: {
                    name: 'INVALID_REQUEST',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    debug_id: '10398537340c8',
                    details: [
                      {
                        field: '/purchase_units',
                        value: '[]',
                        location: 'body',
                        issue: 'INVALID_ARRAY_MIN_ITEMS',
                        description: 'The number of items in an array parameter is too small.',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/api/orders/v2/#error-INVALID_ARRAY_MIN_ITEMS',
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
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                create_422_unprocessable_entity_missing_pickup_address: {
                  summary: 'Create Order - 422 Unprocessable Entity Error - Missing Pickup Address',
                  description:
                    'This code sample attempts to create an order but the shipping address is required and `shipping.type` is set to PICKUP_FROM_PERSON ',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    details: [
                      {
                        field: "/purchase_units/@reference_id=='PUHF'/shipping/address",
                        issue: 'MISSING_SHIPPING_ADDRESS',
                        description:
                          'The shipping address is required when `shipping_preference=SET_PROVIDED_ADDRESS`.',
                      },
                    ],
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: 'f200264a4e02a',
                    links: [
                      {
                        href: 'https://developer.paypal.com/api/rest/reference/orders/v2/errors/#MISSING_SHIPPING_ADDRESS',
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
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 108, {
                expected: 'a string of at most 108 characters',
              }),
            ),
          ),
          'paypal-partner-attribution-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
          prefer: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z=,-]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 25, {
              expected: 'a string of at most 25 characters',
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
    validator('json', Schema.toStandardSchemaV1(OrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/checkout/orders/:id',
    describeRoute({
      operationId: 'orders.get',
      summary: 'Show order details',
      description:
        'Shows details for an order, by ID.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#get-order">Orders v2 errors</a>.</blockquote>',
      tags: ['orders'],
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/payments/payment',
            'https://uri.paypal.com/services/payments/orders/deprecating-jssdk-migration-for-limited-merchants',
          ],
        },
      ],
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows order details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
              examples: {
                '00_orders_get': {
                  summary: 'Get Order - Show Order Details After Customer Approval',
                  description: 'Shows order details immediately after customer approval.',
                  value: {
                    id: '5O190127TN364715T',
                    payment_source: {
                      paypal: {
                        name: { given_name: 'John', surname: 'Doe' },
                        email_address: 'customer@example.com',
                        account_id: 'QYR5Z8XDVJNXQ',
                      },
                    },
                    purchase_units: [
                      {
                        reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                        amount: { currency_code: 'USD', value: '100.00' },
                      },
                    ],
                    payer: {
                      name: { given_name: 'John', surname: 'Doe' },
                      email_address: 'customer@example.com',
                      payer_id: 'QYR5Z8XDVJNXQ',
                    },
                    create_time: '2018-04-01T21:18:49Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://www.paypal.com/checkoutnow?token=5O190127TN364715T',
                        rel: 'approve',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                        rel: 'edit',
                        method: 'PATCH',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T/capture',
                        rel: 'capture',
                        method: 'POST',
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
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z_]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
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
  .patch(
    '/v2/checkout/orders/:id',
    describeRoute({
      operationId: 'orders.patch',
      summary: 'Update order',
      description:
        'Updates an order with a `CREATED` or `APPROVED` status. You cannot update an order with the `COMPLETED` status.<br/><br/>To make an update, you must provide a `reference_id`. If you omit this value with an order that contains only one purchase unit, PayPal sets the value to `default` which enables you to use the path: <code>\\"/purchase_units/@reference_id==\'default\'/{attribute-or-object}\\"</code>. Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#patch-order">Orders v2 errors</a>.</blockquote>Patchable attributes or objects:<br/><br/><table><thead><th>Attribute</th><th>Op</th><th>Notes</th></thead><tbody><tr><td><code>intent</code></td><td>replace</td><td></td></tr><tr><td><code>payer</code></td><td>replace, add</td><td>Using replace op for <code>payer</code> will replace the whole <code>payer</code> object with the value sent in request.</td></tr><tr><td><code>purchase_units</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].custom_id</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].description</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].payee.email</code></td><td>replace</td><td></td></tr><tr><td><code>purchase_units[].shipping.name</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.email_address</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.phone_number</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.options</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.address</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.type</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].soft_descriptor</code></td><td>replace, remove</td><td></td></tr><tr><td><code>purchase_units[].amount</code></td><td>replace</td><td></td></tr><tr><td><code>purchase_units[].items</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].invoice_id</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].payment_instruction</code></td><td>replace</td><td></td></tr><tr><td><code>purchase_units[].payment_instruction.disbursement_mode</code></td><td>replace</td><td>By default, <code>disbursement_mode</code> is <code>INSTANT</code>.</td></tr><tr><td><code>purchase_units[].payment_instruction.payee_receivable_fx_rate_id</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].payment_instruction.platform_fees</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].supplementary_data.airline</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].supplementary_data.card</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>application_context.client_configuration</code></td><td>replace, add</td><td></td></tr></tbody></table>',
      tags: ['orders'],
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/payments/payment',
            'https://uri.paypal.com/services/payments/orders/deprecating-jssdk-migration-for-limited-merchants',
          ],
        },
      ],
      responses: {
        '204': _204ResponseResponse,
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                patch_400_invalid_shipping_address: {
                  summary: 'Patch Order - 400 Bad Request Error - Shipping Address Invalid',
                  description:
                    'This code sample attempts to update an the shipping address with an invalid value. The request fails.',
                  value: {
                    name: 'INVALID_REQUEST',
                    details: [
                      {
                        field: "/purchase_units/@reference_id=='Reference ID 2'/shipping/address",
                        value: 'x',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    debug_id: 'f087ef02ffdb6',
                    links: [
                      {
                        href: 'https://developer.paypal.com/api/orders/v2/#error-INVALID_PARAMETER_SYNTAX',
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
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                patch_422_payer_patch_not_allowed: {
                  summary: 'Patch Order - 422 Unprocessable Entity Error - Payer Patch Not Allowed',
                  description:
                    'This code sample attempts to update an order with a payer object. The request fails since buyer has already approved.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    details: [
                      {
                        field: '/payer',
                        issue: 'PAYER_PATCH_NOT_ALLOWED',
                        description:
                          'Payer path patch is not allowed after payer has approved the order.',
                        location: 'body',
                      },
                    ],
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: '90957fca61718',
                    links: [
                      {
                        href: 'https://developer.paypal.com/api/orders/v2/#error-PAYER_PATCH_NOT_ALLOWED',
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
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
    validator('json', Schema.toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/confirm-payment-source',
    describeRoute({
      operationId: 'orders.confirm',
      summary: 'Confirm the Order',
      description:
        'Payer confirms their intent to pay for the the Order with the given payment source.',
      tags: ['orders'],
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/payments/payment',
            'https://uri.paypal.com/services/payments/initiatepayment',
            'https://uri.paypal.com/services/payments/orders/client_sdk_orders_api',
          ],
        },
      ],
      responses: {
        '200': {
          description:
            'A successful request indicates that the payment source was added to the Order. A successful request returns the HTTP `200 OK` status code with a JSON response body that shows order details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
              examples: {
                '00_orders_confirm': {
                  summary: 'Confirm Order - PayPal Wallet Resulting in Payer Action Required',
                  description:
                    'The API Caller is adding or changing the PayPal wallet payment_source on an Order after the Order has been created. Orders status transitions to PAYER_ACTION_REQUIRED.',
                  value: {
                    id: '5O190127TN364715T',
                    payment_source: {
                      paypal: {
                        name: { given_name: 'John', surname: 'Doe' },
                        email_address: 'customer@example.com',
                      },
                    },
                    payer: {
                      name: { given_name: 'John', surname: 'Doe' },
                      email_address: 'customer@example.com',
                    },
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/checkout/orders/5O190127TN364715T',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://www.paypal.com/checkoutnow?token=5O190127TN364715T',
                        rel: 'payer-action',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                confirm_400_bad_request_missing_required_parameter: {
                  summary:
                    'Confirm Order - 400 Bad Request Error - Missing Required Parameter - Payment Source',
                  description:
                    'This code sample attempts to confirm an order, but the payment source is missing. The request fails.',
                  value: {
                    name: 'INVALID_REQUEST',
                    details: [
                      {
                        field: '/payment_source',
                        issue: 'MISSING_REQUIRED_PARAMETER',
                        description: 'A required field or parameter is missing.',
                        location: 'body',
                      },
                    ],
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    debug_id: '90957fca61718',
                    links: [
                      {
                        href: 'https://developer.paypal.com/api/orders/v2/#error-MISSING_REQUIRED_PARAMETER',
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
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                confirm_422_unprocessable_entity_paypal_wallet_vault_id_payment_source_mismatch: {
                  summary:
                    'Confirm Order - 422 Unprocessable Entity Error -Using Card Vault ID for a PayPal Wallet Payment Source',
                  description:
                    'Attempt to Confirm PayPal Wallet for an order with card vault id. The request fails with a MISMATCHED_VAULT_ID_TO_PAYMENT_SOURCE error.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    details: [
                      {
                        field: '/payment_source/paypal/vault_id',
                        location: 'body',
                        issue: 'MISMATCHED_VAULT_ID_TO_PAYMENT_SOURCE',
                        description:
                          'The vault_id does not match the payment_source provided. Please verify that the vault_id token used refers to the matching payment_source and try again. For example, a PayPal token cannot be passed in the vault_id field in the payment_source.card object.',
                      },
                    ],
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: '90957fca61718',
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/orders/v2/#error-MISMATCHED_VAULT_ID_TO_PAYMENT_SOURCE',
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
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
          prefer: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z=]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 25, {
              expected: 'a string of at most 25 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConfirmOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/authorize',
    describeRoute({
      operationId: 'orders.authorize',
      summary: 'Authorize payment for order',
      description:
        'Authorizes payment for an order. To successfully authorize payment for an order, the buyer must first approve the order or a valid payment_source must be provided in the request. A buyer can approve the order upon being redirected to the rel:approve URL that was returned in the HATEOAS links in the create order response.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#authorize-order">Orders v2 errors</a>.</blockquote>',
      tags: ['orders'],
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/payments/payment',
            'https://uri.paypal.com/services/payments/orders/deprecating-jssdk-migration-for-limited-merchants',
          ],
        },
      ],
      responses: {
        '200': {
          description:
            'A successful response to an idempotent request returns the HTTP `200 OK` status code with a JSON response body that shows authorized payment details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderAuthorizeResponseSchema)),
              examples: {
                orders_authorize_idempotent: {
                  summary: 'Authorize Order - Idempotent Response with PayPal Wallet',
                  description:
                    'Authorizes payment for an order with the same idempotency key. By default, uses the minimal representation.',
                  value: {
                    id: '5O190127TN364715T',
                    payment_source: {
                      paypal: {
                        name: { given_name: 'John', surname: 'Doe' },
                        account_status: 'VERIFIED',
                        email_address: 'customer@example.com',
                        account_id: 'QYR5Z8XDVJNXQ',
                      },
                    },
                    purchase_units: [
                      {
                        reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                        shipping: {
                          address: {
                            address_line_1: '2211 N First Street',
                            address_line_2: 'Building 17',
                            admin_area_2: 'San Jose',
                            admin_area_1: 'CA',
                            postal_code: '95131',
                            country_code: 'US',
                          },
                        },
                        payments: {
                          authorizations: [
                            {
                              id: '0AW2184448108334S',
                              status: 'CREATED',
                              amount: { currency_code: 'USD', value: '100.00' },
                              seller_protection: {
                                status: 'ELIGIBLE',
                                dispute_categories: [
                                  'ITEM_NOT_RECEIVED',
                                  'UNAUTHORIZED_TRANSACTION',
                                ],
                              },
                              expiration_time: '2018-05-01T21:20:49Z',
                              create_time: '2018-04-01T21:20:49Z',
                              update_time: '2018-04-01T21:20:49Z',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/0AW2184448108334S',
                                  rel: 'self',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/0AW2184448108334S/capture',
                                  rel: 'capture',
                                  method: 'POST',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/0AW2184448108334S/void',
                                  rel: 'void',
                                  method: 'POST',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/0AW2184448108334S/reauthorize',
                                  rel: 'reauthorize',
                                  method: 'POST',
                                },
                              ],
                            },
                          ],
                        },
                      },
                    ],
                    payer: {
                      name: { given_name: 'John', surname: 'Doe' },
                      email_address: 'customer@example.com',
                      payer_id: 'QYR5Z8XDVJNXQ',
                    },
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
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
        '201': {
          description:
            'A successful response to a non-idempotent request returns the HTTP `201 Created` status code with a JSON response body that shows authorized payment details. If a duplicate response is retried, returns the HTTP `200 OK` status code. By default, the response is minimal. If you need the complete resource representation, you must pass the <a href="https://developer.paypal.com/docs/api/orders/v2/#orders-authorize-header-parameters"><code>Prefer: return=representation</code> request header</a>.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderAuthorizeResponseSchema)),
              examples: {
                '00_orders_authorize': {
                  summary: 'Authorize Order - PayPal Wallet as Payment Source',
                  description:
                    'Authorize payment for an order after PayPal wallet approval. By default, uses the minimal representation.',
                  value: {
                    id: '5O190127TN364715T',
                    payment_source: {
                      paypal: {
                        name: { given_name: 'John', surname: 'Doe' },
                        email_address: 'customer@example.com',
                        account_id: 'QYR5Z8XDVJNXQ',
                      },
                    },
                    purchase_units: [
                      {
                        reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                        payments: {
                          authorizations: [
                            {
                              id: '3C679366HH908993F',
                              status: 'CREATED',
                              amount: { currency_code: 'USD', value: '100.00' },
                              seller_protection: {
                                status: 'ELIGIBLE',
                                dispute_categories: [
                                  'ITEM_NOT_RECEIVED',
                                  'UNAUTHORIZED_TRANSACTION',
                                ],
                              },
                              expiration_time: '2021-10-08T23:37:39Z',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/5O190127TN364715T',
                                  rel: 'self',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/5O190127TN364715T/capture',
                                  rel: 'capture',
                                  method: 'POST',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/5O190127TN364715T/void',
                                  rel: 'void',
                                  method: 'POST',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                                  rel: 'up',
                                  method: 'GET',
                                },
                              ],
                            },
                          ],
                        },
                      },
                    ],
                    payer: {
                      name: { given_name: 'John', surname: 'Doe' },
                      email_address: 'customer@example.com',
                      payer_id: 'QYR5Z8XDVJNXQ',
                    },
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                },
                orders_authorize_paypal_wallet_vault_id: {
                  summary: 'Authorize Order - PayPal Wallet Vault ID',
                  description:
                    'Authorizes payment for an order through a previously acquired vault id for a PayPal wallet. By default, uses the minimal representation.',
                  value: {
                    id: '5O190127TN364715T',
                    payment_source: {
                      paypal: {
                        name: { given_name: 'John', surname: 'Doe' },
                        email_address: 'customer@example.com',
                        account_id: 'QYR5Z8XDVJNXQ',
                        account_status: 'VERIFIED',
                      },
                    },
                    purchase_units: [
                      {
                        reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                        shipping: {
                          address: {
                            address_line_1: '2211 N First Street',
                            address_line_2: 'Building 17',
                            admin_area_2: 'San Jose',
                            admin_area_1: 'CA',
                            postal_code: '95131',
                            country_code: 'US',
                          },
                        },
                        payments: {
                          authorizations: [
                            {
                              id: '0AW2184448108334S',
                              status: 'CREATED',
                              amount: { currency_code: 'USD', value: '100.00' },
                              seller_protection: {
                                status: 'ELIGIBLE',
                                dispute_categories: [
                                  'ITEM_NOT_RECEIVED',
                                  'UNAUTHORIZED_TRANSACTION',
                                ],
                              },
                              expiration_time: '2022-01-29T21:20:49Z',
                              create_time: '2021-12-29T21:20:49Z',
                              update_time: '2021-12-29T21:20:49Z',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/0AW2184448108334S',
                                  rel: 'self',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/0AW2184448108334S/capture',
                                  rel: 'capture',
                                  method: 'POST',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/0AW2184448108334S/void',
                                  rel: 'void',
                                  method: 'POST',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/authorizations/0AW2184448108334S/reauthorize',
                                  rel: 'reauthorize',
                                  method: 'POST',
                                },
                              ],
                            },
                          ],
                        },
                      },
                    ],
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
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
        '202': {
          description:
            'The request has been accepted for processing, but the processing has not been completed yet. The server returns the HTTP `202 Accepted` status code to indicate that the request is valid and will be handled asynchronously.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderAuthorizeResponseSchema)),
            },
          },
        },
        '207': {
          description:
            'The request was successfully processed, but the result contains mixed outcomes. When an order includes multiple purchase units, the server returns the HTTP `207 Multi-Status` code to indicate that one or more purchase units were processed successfully while others failed. The response body provides the processing result for each purchase unit.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderAuthorizeResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the resource. The HTTP `409 Conflict` status code is returned when the requested operation is not allowed because the order or one or more purchase units are in a state that prevents the operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                authorize_422_payer_action_required_cib_psd2_sca_ba_in_sc: {
                  summary: 'Authorize Order - 422 - Payer Action Required',
                  description:
                    'This code sample attempts to authorize payment for an order that was created by the api caller and the payment could not be processed due to PSD2 SCA compliance requirement.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    details: [
                      {
                        issue: 'PAYER_ACTION_REQUIRED',
                        description:
                          'Transaction cannot complete successfully, instruct the buyer to return to PayPal.',
                      },
                    ],
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: 'f63fbc340a6ce',
                    links: [
                      {
                        href: 'https://developer.paypal.com/api/orders/v2/#error-PAYER_ACTION_REQUIRED',
                        rel: 'information_link',
                        method: 'GET',
                      },
                      {
                        href: 'https://www.paypal.com/checkoutnow?token=9SY02093A2309081P',
                        rel: 'payer-action',
                        method: 'GET',
                      },
                    ],
                  },
                },
                authorize_422_unprocessable_entity_payment_denied: {
                  summary: 'Authorize Order - 422 Unprocessable Entity Error - Payment Denied',
                  description:
                    'This code sample attempts to authorize an order, but the payment is denied by PayPal. This can occur due to various reasons such as insufficient funds, expired card, incorrect payment information, or payment gateway issues.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    details: [
                      {
                        issue: 'PAYMENT_DENIED',
                        description: 'PayPal has declined to process this transaction.',
                      },
                    ],
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: 'eb476257836d9',
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/orders/v2/#error-PAYMENT_DENIED',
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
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
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 108, {
                expected: 'a string of at most 108 characters',
              }),
            ),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z=,-]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 25, {
              expected: 'a string of at most 25 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
          'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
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
    validator('json', Schema.toStandardSchemaV1(OrderAuthorizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/capture',
    describeRoute({
      operationId: 'orders.capture',
      summary: 'Capture payment for order',
      description:
        'Captures payment for an order. To successfully capture payment for an order, the buyer must first approve the order or a valid payment_source must be provided in the request. A buyer can approve the order upon being redirected to the rel:approve URL that was returned in the HATEOAS links in the create order response.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#capture-order">Orders v2 errors</a>.</blockquote>',
      tags: ['orders'],
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/payments/payment',
            'https://uri.paypal.com/services/payments/orders/deprecating-jssdk-migration-for-limited-merchants',
          ],
        },
      ],
      responses: {
        '200': {
          description:
            'A successful response to an idempotent request returns the HTTP `200 OK` status code with a JSON response body that shows captured payment details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
              examples: {
                orders_capture_wallet_idempotent: {
                  summary: 'Capture Order - Idempotent Response with PayPal Wallet',
                  description:
                    'Captures payment for an order after wallet approval with the same idempotency key. By default, uses the minimal representation.',
                  value: {
                    id: '5O190127TN364715T',
                    payment_source: {
                      paypal: {
                        name: { given_name: 'John', surname: 'Doe' },
                        email_address: 'customer@example.com',
                        account_id: 'QYR5Z8XDVJNXQ',
                        account_status: 'VERIFIED',
                      },
                    },
                    purchase_units: [
                      {
                        reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                        shipping: {
                          address: {
                            address_line_1: '2211 N First Street',
                            address_line_2: 'Building 17',
                            admin_area_2: 'San Jose',
                            admin_area_1: 'CA',
                            postal_code: '95131',
                            country_code: 'US',
                          },
                        },
                        payments: {
                          captures: [
                            {
                              id: '3C679366HH908993F',
                              status: 'COMPLETED',
                              amount: { currency_code: 'USD', value: '100.00' },
                              seller_protection: {
                                status: 'ELIGIBLE',
                                dispute_categories: [
                                  'ITEM_NOT_RECEIVED',
                                  'UNAUTHORIZED_TRANSACTION',
                                ],
                              },
                              final_capture: true,
                              seller_receivable_breakdown: {
                                gross_amount: { currency_code: 'USD', value: '100.00' },
                                paypal_fee: { currency_code: 'USD', value: '3.00' },
                                net_amount: { currency_code: 'USD', value: '97.00' },
                              },
                              create_time: '2018-04-01T21:20:49Z',
                              update_time: '2018-04-01T21:20:49Z',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                                  rel: 'self',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F/refund',
                                  rel: 'refund',
                                  method: 'POST',
                                },
                              ],
                            },
                          ],
                        },
                      },
                    ],
                    payer: {
                      name: { given_name: 'John', surname: 'Doe' },
                      email_address: 'customer@example.com',
                      payer_id: 'QYR5Z8XDVJNXQ',
                    },
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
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
        '201': {
          description:
            'A successful response to a non-idempotent request returns the HTTP `201 Created` status code with a JSON response body that shows captured payment details. If a duplicate response is retried, returns the HTTP `200 OK` status code. By default, the response is minimal. If you need the complete resource representation, pass the <a href="https://developer.paypal.com/docs/api/orders/v2/#orders-authorize-header-parameters"><code>Prefer: return=representation</code> request header</a>.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
              examples: {
                '00_orders_capture': {
                  summary: 'Capture Order - PayPal Wallet as Payment Source',
                  description:
                    'Captures payment for an order after wallet approval. By default, uses the minimal representation.',
                  value: {
                    id: '5O190127TN364715T',
                    payment_source: {
                      paypal: {
                        name: { given_name: 'John', surname: 'Doe' },
                        email_address: 'customer@example.com',
                        account_id: 'QYR5Z8XDVJNXQ',
                      },
                    },
                    purchase_units: [
                      {
                        reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                        shipping: {
                          address: {
                            address_line_1: '2211 N First Street',
                            address_line_2: 'Building 17',
                            admin_area_2: 'San Jose',
                            admin_area_1: 'CA',
                            postal_code: '95131',
                            country_code: 'US',
                          },
                        },
                        payments: {
                          captures: [
                            {
                              id: '3C679366HH908993F',
                              status: 'COMPLETED',
                              amount: { currency_code: 'USD', value: '100.00' },
                              seller_protection: {
                                status: 'ELIGIBLE',
                                dispute_categories: [
                                  'ITEM_NOT_RECEIVED',
                                  'UNAUTHORIZED_TRANSACTION',
                                ],
                              },
                              final_capture: true,
                              seller_receivable_breakdown: {
                                gross_amount: { currency_code: 'USD', value: '100.00' },
                                paypal_fee: { currency_code: 'USD', value: '3.00' },
                                net_amount: { currency_code: 'USD', value: '97.00' },
                              },
                              create_time: '2018-04-01T21:20:49Z',
                              update_time: '2018-04-01T21:20:49Z',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                                  rel: 'self',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F/refund',
                                  rel: 'refund',
                                  method: 'POST',
                                },
                              ],
                            },
                          ],
                        },
                      },
                    ],
                    payer: {
                      name: { given_name: 'John', surname: 'Doe' },
                      email_address: 'customer@example.com',
                      payer_id: 'QYR5Z8XDVJNXQ',
                    },
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                },
                orders_capture_vault_wallet: {
                  summary: 'Capture Order - Minimal Representation with PayPal Wallet Vault ID',
                  description:
                    'The partner captures payment for an order after PayPal Wallet approval. By default, uses the minimal representation.',
                  value: {
                    id: '5O190127TN364715T',
                    payment_source: {
                      paypal: { attributes: { vault: { id: 'm6yd4yw', status: 'CREATED' } } },
                    },
                    purchase_units: [
                      {
                        reference_id: 'refernece_id_1001',
                        shipping: {
                          name: { full_name: 'William Chris' },
                          address: {
                            address_line_1: '500 Hillside Street',
                            address_line_2: '#100',
                            admin_area_2: 'San Jose',
                            admin_area_1: 'CA',
                            postal_code: '95131',
                            country_code: 'US',
                          },
                        },
                        payments: {
                          captures: [
                            {
                              id: '54986457XR262021N',
                              status: 'COMPLETED',
                              amount: { currency_code: 'USD', value: '31.01' },
                              final_capture: true,
                              seller_protection: {
                                status: 'ELIGIBLE',
                                dispute_categories: [
                                  'ITEM_NOT_RECEIVED',
                                  'UNAUTHORIZED_TRANSACTION',
                                ],
                              },
                              seller_receivable_breakdown: {
                                gross_amount: { currency_code: 'USD', value: '31.01' },
                                platform_fees: [
                                  {
                                    amount: { currency_code: 'USD', value: '10.01' },
                                    payee: { merchant_id: 'J8NCBBULP5JH2' },
                                  },
                                ],
                                net_amount: { currency_code: 'USD', value: '21.00' },
                              },
                              invoice_id: 'invoice_id_380358551C5240203',
                              custom_id: 'custom_id_1001',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/54986457XR262021N',
                                  rel: 'self',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/54986457XR262021N/refund',
                                  rel: 'refund',
                                  method: 'POST',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/checkout/orders/12645781RH9888226',
                                  rel: 'up',
                                  method: 'GET',
                                },
                              ],
                              create_time: '2020-06-08T23:11:34Z',
                              update_time: '2020-06-08T23:11:34Z',
                            },
                          ],
                        },
                      },
                    ],
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/vault/payment-tokens/m6yd4yw',
                        rel: 'payment-token',
                        method: 'GET',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '202': {
          description:
            'The request has been accepted for processing, but the processing has not been completed yet. The server returns the HTTP `202 Accepted` status code to indicate that the request is valid and will be handled asynchronously.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
        },
        '207': {
          description:
            'The request was successfully processed, but the result contains mixed outcomes. When an order includes multiple purchase units, the server returns the HTTP `207 Multi-Status` code to indicate that one or more purchase units were processed successfully while others failed. The response body provides the processing result for each purchase unit.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the resource. The HTTP `409 Conflict` status code is returned when the requested operation is not allowed because the order or one or more purchase units are in a state that prevents the operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                capture_422_payer_action_required_cib_psd2_sca_ba_in_sc: {
                  summary: 'Capture Order - 422 - Payer Action Required',
                  description:
                    'This code sample attempts to capture payment for an order that was created by the api caller and the payment could not be processed due to PSD2 SCA compliance requirement.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    details: [
                      {
                        issue: 'PAYER_ACTION_REQUIRED',
                        description:
                          'Transaction cannot complete successfully, instruct the buyer to return to PayPal.',
                      },
                    ],
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: 'f63fbc340a6ce',
                    links: [
                      {
                        href: 'https://developer.paypal.com/api/orders/v2/#error-PAYER_ACTION_REQUIRED',
                        rel: 'information_link',
                        method: 'GET',
                      },
                      {
                        href: 'https://www.paypal.com/checkoutnow?token=5O190127TN364715T',
                        rel: 'payer-action',
                        method: 'GET',
                      },
                    ],
                  },
                },
                capture_422_unprocessable_entity: {
                  summary:
                    'Capture Order - 422 Unprocessable Entity Error - Action Does Not Match Intent',
                  description:
                    'This code sample attempts to capture payment for an order that was created with `intent=AUTHORIZE`. The operation is incorrect.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    details: [
                      {
                        location: 'body',
                        issue: 'ACTION_DOES_NOT_MATCH_INTENT',
                        description:
                          'The order was created with an intent of `AUTHORIZE`. To complete authorization, use `/v2/checkout/orders/{order_id}/authorize`. Or, alternately create an order with an intent of `CAPTURE`.',
                      },
                    ],
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: '90957fca61718',
                    links: [
                      {
                        href: 'https://developer.paypal.com/api/orders/v2/#error-ACTION_DOES_NOT_MATCH_INTENT',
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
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
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 108, {
                expected: 'a string of at most 108 characters',
              }),
            ),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z=,-]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 25, {
              expected: 'a string of at most 25 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
          'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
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
    validator('json', Schema.toStandardSchemaV1(OrderCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/track',
    describeRoute({
      operationId: 'orders.track.create',
      summary: 'Add tracking information for an Order.',
      description: 'Adds tracking information for an Order.',
      tags: ['orders'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/payment'] }],
      responses: {
        '200': {
          description:
            'A successful response to an idempotent request returns the HTTP `200 OK` status code with a JSON response body that shows tracker details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
              examples: {
                orders_track_create_idempotent_complete_request: {
                  summary: 'Add Tracking to Order - Idempotent Response',
                  description:
                    'Adds tracking information for a PayPal Order with the same capture id & tracking number. Idempotency for trackers is based on the capture_id and tracking_number combination sent in the request body.',
                  value: {
                    id: '5O190127TN364715T',
                    purchase_units: [
                      {
                        reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                        items: [
                          {
                            name: 'Air Jordan Shoe',
                            sku: 'sku01',
                            quantity: '1',
                            unit_amount: { currency_code: 'USD', value: '50.00' },
                          },
                          {
                            name: 'T-Shirt',
                            sku: 'sku02',
                            quantity: '1',
                            unit_amount: { currency_code: 'USD', value: '50.00' },
                          },
                        ],
                        shipping: {
                          trackers: [
                            {
                              id: '8MC585209K746392H-443844607820',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                                  rel: 'up',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T/trackers/8MC585209K746392H-443844607820',
                                  rel: 'edit',
                                  method: 'PATCH',
                                },
                              ],
                              create_time: '2022-08-12T21:20:49Z',
                              update_time: '2022-08-12T21:20:49Z',
                            },
                          ],
                        },
                        payments: {
                          captures: [
                            {
                              id: '8MC585209K746392H',
                              status: 'COMPLETED',
                              amount: { currency_code: 'USD', value: '100.00' },
                              seller_protection: { status: 'NOT_ELIGIBLE' },
                              final_capture: true,
                              seller_receivable_breakdown: {
                                gross_amount: { currency_code: 'USD', value: '100.00' },
                                paypal_fee: { currency_code: 'USD', value: '3.00' },
                                net_amount: { currency_code: 'USD', value: '97.00' },
                              },
                              create_time: '2018-04-01T21:20:49Z',
                              update_time: '2018-04-01T21:20:49Z',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/8MC585209K746392H',
                                  rel: 'self',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/8MC585209K746392H/refund',
                                  rel: 'refund',
                                  method: 'POST',
                                },
                              ],
                            },
                          ],
                        },
                      },
                    ],
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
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
        '201': {
          description:
            'A successful response to a non-idempotent request returns the HTTP `201 Created` status code with a JSON response body that shows tracker details. If a duplicate response is retried, returns the HTTP `200 OK` status code.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSchema)),
              examples: {
                orders_track_create_complete_request: {
                  summary: 'Add Tracking to Order - Carrier Information and Items Breakdown',
                  description: 'Adds tracking information for a PayPal order.',
                  value: {
                    id: '5O190127TN364715T',
                    purchase_units: [
                      {
                        reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                        items: [
                          {
                            name: 'Air Jordan Shoe',
                            sku: 'sku01',
                            quantity: '1',
                            unit_amount: { currency_code: 'USD', value: '50.00' },
                          },
                          {
                            name: 'T-Shirt',
                            sku: 'sku02',
                            quantity: '1',
                            unit_amount: { currency_code: 'USD', value: '50.00' },
                          },
                        ],
                        shipping: {
                          trackers: [
                            {
                              id: '8MC585209K746392H-443844607820',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
                                  rel: 'up',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T/trackers/8MC585209K746392H-443844607820',
                                  rel: 'edit',
                                  method: 'PATCH',
                                },
                              ],
                              create_time: '2022-08-12T21:20:49Z',
                              update_time: '2022-08-12T21:20:49Z',
                            },
                          ],
                        },
                        payments: {
                          captures: [
                            {
                              id: '8MC585209K746392H',
                              status: 'COMPLETED',
                              amount: { currency_code: 'USD', value: '100.00' },
                              seller_protection: { status: 'NOT_ELIGIBLE' },
                              final_capture: true,
                              seller_receivable_breakdown: {
                                gross_amount: { currency_code: 'USD', value: '100.00' },
                                paypal_fee: { currency_code: 'USD', value: '3.00' },
                                net_amount: { currency_code: 'USD', value: '97.00' },
                              },
                              create_time: '2018-04-01T21:20:49Z',
                              update_time: '2018-04-01T21:20:49Z',
                              links: [
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/8MC585209K746392H',
                                  rel: 'self',
                                  method: 'GET',
                                },
                                {
                                  href: 'https://api-m.paypal.com/v2/payments/captures/8MC585209K746392H/refund',
                                  rel: 'refund',
                                  method: 'POST',
                                },
                              ],
                            },
                          ],
                        },
                      },
                    ],
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/checkout/orders/5O190127TN364715T',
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
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                track_create_400_missing_parameter: {
                  summary: 'Add Tracking to Order - 400 Bad Request - Missing Required Parameter',
                  description:
                    'This code sample attempts to add tracking information for a PayPal order but required parameter capture id is not passed.',
                  value: {
                    name: 'INVALID_REQUEST',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    debug_id: '360ee42996992',
                    details: [
                      {
                        field: '/capture_id',
                        issue: 'MISSING_REQUIRED_PARAMETER',
                        description: 'A required field / parameter is missing.',
                        location: 'body',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/api/orders/v2/#error-MISSING_REQUIRED_PARAMETER',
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
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                track_create_422_unprocessable_entity_invalid_capture_status: {
                  summary:
                    'Add Tracking to Order - 422 Unprocessable Entity Error - Invalid Capture Status.',
                  description:
                    'This code sample attempts to add tracking information for a PayPal order but the request fails as capture status is invalid.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: '360ee42996992',
                    details: [
                      {
                        issue: 'CAPTURE_STATUS_NOT_VALID',
                        description:
                          'Invalid capture status. Tracker information can only be added to captures in `COMPLETED` state.',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/orders/v2/#error-CAPTURE_STATUS_NOT_VALID',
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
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
    validator('json', Schema.toStandardSchemaV1(OrderTrackerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/checkout/orders/:id/trackers/:tracker_id',
    describeRoute({
      operationId: 'orders.trackers.patch',
      summary: 'Update or cancel tracking information for an order',
      description:
        'Updates or cancels the tracking information for a PayPal order, by ID. Updatable attributes or objects:<br/><br/><table><thead><th>Attribute</th><th>Op</th><th>Notes</th></thead><tbody></tr><tr><td><code>items</code></td><td>replace</td><td>Using replace op for <code>items</code> will replace the entire <code>items</code> object with the value sent in request.</td></tr><tr><td><code>notify_payer</code></td><td>replace, add</td><td></td></tr><tr><td><code>status</code></td><td>replace</td><td>Only patching status to CANCELLED is currently supported.</td></tr></tbody></table>',
      tags: ['trackers'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/payment'] }],
      responses: {
        '204': _204ResponseResponse,
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                trackers_patch_400_invalid_patch_value: {
                  summary: 'Patch Tracking Information - 400 Bad Request Error - Invalid Request.',
                  description:
                    'This code sample attempts to update an order tracking information to replace notify_payer, but the request fails due to invalid value in the request.',
                  value: {
                    name: 'INVALID_REQUEST',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    debug_id: '2f541ace12987',
                    details: [
                      {
                        field: '/notify_payer',
                        issue: 'INVALID_PARAMETER_VALUE',
                        description: 'The value of a field is invalid.',
                        location: 'body',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/orders/v2/#error-INVALID_PARAMETER_VALUE',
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
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                trackers_patch_422_cannot_patch_cancelled_tracker: {
                  summary:
                    'Patch Tracking Information - 422 UNPROCESSABLE ENTITY Error - Cannot patch cancelled tracker.',
                  description:
                    'This code sample attempts to update an order\'s Tracking information but the request fails as the tracker had been previously transitioned into the "cancelled" state.',
                  value: {
                    name: 'UNPROCESSABLE_ENTITY',
                    message:
                      'The requested action could not be performed, semantically incorrect, or failed business validation.',
                    debug_id: '3178dbf457625',
                    details: [
                      {
                        field: 'path',
                        value: '/status',
                        location: 'body',
                        issue: 'CANNOT_PATCH_CANCELLED_TRACKER',
                        description: 'Cancelled trackers cannot be modified.',
                      },
                    ],
                    links: [
                      {
                        href: 'https://developer.paypal.com/docs/api/orders/v2/#error-NOT_PATCHABLE',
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          tracker_id: Schema.String.check(
            Schema.isPattern(/^[A-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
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
    validator('json', Schema.toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/order-update-callback',
    describeRoute({
      operationId: 'server.callback',
      summary: 'Receive updated order information via callback URL',
      description:
        "The documentation for this 'endpoint' is different from the other endpoints under v2 Orders. For this endpoint the role of client and server is reversed. The client sending the request is PayPal, and the server sending the response is the merchant. In the request, PayPal will send the buyer's redacted shipping address and selected shipping option to the callback URL defined the create order request. The response from the merchant will update the Orders resource.",
      tags: ['externalcallback'],
      security: [{ Oauth2: ['https://uri.paypal.com/services/payments/payment'] }],
      responses: {
        '200': {
          description: 'The callback to merchant was successful.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderUpdateCallbackResponseSchema)),
              examples: {
                orders_shippingOptionsExternalCallback_discount_code_callback_add_code: {
                  summary: 'Discount Code Callback Request - Adding a Discount Code',
                  description:
                    "The PayPal callback server sends a request with the discount code provided by the buyer, along with the buyer's address and purchase_units of the order, to the merchant listener URL. The request payload represents the event triggered when the buyer applies a discount code. The merchant responds with the updated order details, reflecting the discount applied successfully.",
                  value: {
                    id: '5O190127TN364715T',
                    purchase_units: {
                      reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                      amount: {
                        currency_code: 'USD',
                        value: '90.00',
                        breakdown: {
                          item_total: { currency_code: 'USD', value: '90.00' },
                          tax_total: { currency_code: 'USD', value: '10.00' },
                          shipping: { currency_code: 'USD', value: '0.00' },
                          discount: {
                            currency_code: 'USD',
                            value: '10.00',
                            breakdown: [
                              {
                                value: '10.00',
                                currency_code: 'USD',
                                discount_code: 'SUMMER_SALE',
                                description: '$10 off for summer sale',
                              },
                            ],
                          },
                        },
                      },
                      items: [
                        {
                          name: 'T-Shirt',
                          description: 'Green XL',
                          sku: 'sku01',
                          unit_amount: { currency_code: 'USD', value: '90.00' },
                          tax: { currency_code: 'USD', value: '10.00' },
                          quantity: '1',
                          category: 'PHYSICAL_GOODS',
                        },
                      ],
                      shipping: {
                        options: [
                          {
                            id: 'FEDEX',
                            amount: { currency_code: 'USD', value: '0.00' },
                            type: 'SHIPPING',
                            label: 'Free Shipping',
                            selected: true,
                          },
                        ],
                      },
                    },
                  },
                },
                orders_shippingOptionsExternalCallback_discount_code_callback_add_code_no_address: {
                  summary: 'Discount Code Callback Request - Adding a Discount Code - No Address',
                  description:
                    'The PayPal callback server sends a request with the discount code provided by the buyer, along with the purchase_units of the order, to the merchant listener URL. The request payload represents the event triggered when the buyer applies a discount code to an order that does not require shipping. The merchant responds with the updated order details, reflecting the discount applied successfully.',
                  value: { id: '5O190127TN364715T' },
                },
                orders_shippingOptionsExternalCallback_discount_code_callback_remove_code: {
                  summary: 'Discount Code Callback Request - Removing a Discount Code',
                  description:
                    "The PayPal callback server sends a request with the discount code the buyer wants to remove, along with the buyer's address and purchase_units of the order, to the merchant listener URL. The request payload represents the event triggered when the buyer removes a discount code. The merchant responds with the updated order details, reflecting the discount removal.",
                  value: {
                    id: '5O190127TN364715T',
                    purchase_units: {
                      reference_id: 'd9f80740-38f0-11e8-b467-0ed5f89f718b',
                      amount: {
                        currency_code: 'USD',
                        value: '100.00',
                        breakdown: {
                          item_total: { currency_code: 'USD', value: '90.00' },
                          tax_total: { currency_code: 'USD', value: '10.00' },
                          shipping: { currency_code: 'USD', value: '0.00' },
                        },
                      },
                      items: [
                        {
                          name: 'T-Shirt',
                          description: 'Green XL',
                          sku: 'sku01',
                          unit_amount: { currency_code: 'USD', value: '90.00' },
                          tax: { currency_code: 'USD', value: '10.00' },
                          quantity: '1',
                          category: 'PHYSICAL_GOODS',
                        },
                      ],
                      shipping: {
                        options: [
                          {
                            id: 'FEDEX',
                            amount: { currency_code: 'USD', value: '0.00' },
                            type: 'SHIPPING',
                            label: 'Free Shipping',
                            selected: true,
                          },
                        ],
                      },
                    },
                  },
                },
                orders_shippingOptionsExternalCallback_shipping_address_callback_address_alone: {
                  summary: 'Shipping Options Callback Request - Shipping Address Only Event',
                  description:
                    'The PayPal callback server sends request with a buyer\'s shipping address, and the purchase_units of the order, to the merchant listener URL. The request payload is an example of the event that will be sent as soon as the buyer is presented with the "PayPal Buyer Approval" page. The merchant responds with a the appropriate tax calculation for the shipping address, and a list of available shipping options.',
                  value: { id: '8HFTASDATTV' },
                },
                orders_shippingOptionsExternalCallback_shipping_address_callback_with_address_and_options:
                  {
                    summary:
                      'Shipping Options Callback Request - Shipping Address and Shipping Options Event',
                    description:
                      "The PayPal callback server sends request with a buyer's shipping address, the shipping option the buyer selected, and the purchase_units of the order, to the merchant listener URL. The merchant responds with a the appropriate tax calculation and breakdown for the given address and shipping option combination.",
                    value: { id: '8HFTASDATTV' },
                  },
              },
            },
          },
        },
        '400': {
          description:
            'The request is not well-formed, is syntactically incorrect, or violates the schema.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderUpdateCallbackErrorResponseSchema)),
            },
          },
        },
        '401': _401ErrorResponseResponse,
        '403': _403ErrorResponseResponse,
        '422': {
          description:
            'The requested action could not be completed, was semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderUpdateCallbackErrorResponseSchema)),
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
        Schema.Struct({ authorization: Schema.optionalKey(StandardHeaderSchemaSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderUpdateCallbackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
