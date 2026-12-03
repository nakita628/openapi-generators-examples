import {
  Authorization2Schema,
  Capture2Schema,
  DateTimeSchema,
  ErrorSchema,
  LinkDescription2Schema,
  RefundSchema,
} from './schemas'
import { _500ErrorResponseResponseSchema } from './responses'

export const AuthorizationCreatedCallback = {
  'authorizations/{$request.path.authorization_id}': {
    post: {
      summary: 'Authorization created notification',
      description: 'Notification sent when the authorization is created.',
      operationId: 'authorizations.created.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Authorization Created Event',
              description: 'Webhook event notification for authorization created.',
              properties: {
                id: {
                  type: 'string',
                  description: 'The ID of the webhook event notification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                event_version: {
                  type: 'string',
                  description: 'The version of the event.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                create_time: {
                  description: 'The date and time when the webhook event notification was created.',
                  allOf: [DateTimeSchema],
                },
                resource_type: {
                  type: 'string',
                  description:
                    'The name of the resource related to the webhook notification event.',
                  minLength: 1,
                  maxLength: 100,
                  pattern: '^.*$',
                },
                resource_version: {
                  type: 'string',
                  description: 'The version of the resource.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                event_type: {
                  type: 'string',
                  description: 'The event that triggered the webhook event notification.',
                  enum: ['PAYMENT.AUTHORIZATION.CREATED'],
                },
                summary: {
                  type: 'string',
                  description: 'A summary description for the event notification.',
                  minLength: 1,
                  maxLength: 500,
                  pattern: '^.*$',
                },
                resource: { allOf: [Authorization2Schema] },
                links: {
                  type: 'array',
                  description: 'An array of request-related HATEOAS links.',
                  minItems: 1,
                  maxItems: 10,
                  items: LinkDescription2Schema,
                },
              },
            },
            examples: {
              authorization_created: {
                summary: 'Authorization created event',
                description: 'Webhook notification when the authorization is created.',
                value: {
                  id: 'WH-5VE77420C3914002P-5G649181HP975980P',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:00:21.590Z',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.AUTHORIZATION.CREATED',
                  summary: 'A successful payment authorization was created for $ 10.0 USD',
                  resource: {
                    amount: { value: '10.00', currency_code: 'USD' },
                    seller_protection: {
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                      status: 'ELIGIBLE',
                    },
                    supplementary_data: { related_ids: { order_id: '91A92299SF4077927' } },
                    update_time: '2022-10-27T22:00:17Z',
                    create_time: '2022-10-27T22:00:17Z',
                    expiration_time: '2022-11-25T22:00:17Z',
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823',
                      },
                      {
                        method: 'POST',
                        rel: 'capture',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/capture',
                      },
                      {
                        method: 'POST',
                        rel: 'void',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/void',
                      },
                      {
                        method: 'POST',
                        rel: 'reauthorize',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/reauthorize',
                      },
                    ],
                    id: '91T13242G72341823',
                    status: 'CREATED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-5VE77420C3914002P-5G649181HP975980P',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-5VE77420C3914002P-5G649181HP975980P/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const

export const CaptureCompletedCallback = {
  'captures/{$request.path.capture_id}': {
    post: {
      summary: 'Capture completed notification',
      description: 'Notification sent when the capture is completed.',
      operationId: 'captures.completed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Capture Completed Event',
              description: 'Webhook event notification for capture completed.',
              properties: {
                id: {
                  type: 'string',
                  description: 'The ID of the webhook event notification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                event_version: {
                  type: 'string',
                  description: 'The version of the event.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                create_time: {
                  description: 'The date and time when the webhook event notification was created.',
                  allOf: [DateTimeSchema],
                },
                resource_type: {
                  type: 'string',
                  description:
                    'The name of the resource related to the webhook notification event.',
                  minLength: 1,
                  maxLength: 100,
                  pattern: '^.*$',
                },
                resource_version: {
                  type: 'string',
                  description: 'The version of the resource.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                event_type: {
                  type: 'string',
                  description: 'The event that triggered the webhook event notification.',
                  enum: ['PAYMENT.CAPTURE.COMPLETED'],
                },
                summary: {
                  type: 'string',
                  description: 'A summary description for the event notification.',
                  minLength: 1,
                  maxLength: 500,
                  pattern: '^.*$',
                },
                resource: { allOf: [Capture2Schema] },
                links: {
                  type: 'array',
                  description: 'An array of request-related HATEOAS links.',
                  minItems: 1,
                  maxItems: 10,
                  items: LinkDescription2Schema,
                },
              },
            },
            examples: {
              capture_completed: {
                summary: 'Capture completed event',
                description: 'Webhook notification when the capture is completed.',
                value: {
                  id: 'WH-152442318H6474839-1HN0997948621344U',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:32:49.870Z',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.COMPLETED',
                  summary: 'Payment completed for $ 10.0 USD',
                  resource: {
                    amount: { value: '10.00', currency_code: 'USD' },
                    seller_protection: {
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                      status: 'ELIGIBLE',
                    },
                    supplementary_data: { related_ids: { order_id: '28U14622MW998902M' } },
                    update_time: '2022-10-27T22:32:45Z',
                    create_time: '2022-10-27T22:32:45Z',
                    final_capture: true,
                    seller_receivable_breakdown: {
                      paypal_fee: { value: '0.84', currency_code: 'USD' },
                      gross_amount: { value: '10.00', currency_code: 'USD' },
                      net_amount: { value: '9.16', currency_code: 'USD' },
                    },
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E',
                      },
                      {
                        method: 'POST',
                        rel: 'refund',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E/refund',
                      },
                      {
                        method: 'GET',
                        rel: 'up',
                        href: 'https://api-m.paypal.com/v2/checkout/orders/28U14622MW998902M',
                      },
                    ],
                    id: '27C890397M291943E',
                    status: 'COMPLETED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-152442318H6474839-1HN0997948621344U',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-152442318H6474839-1HN0997948621344U/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const

export const CaptureDeclinedCallback = {
  'captures/{$request.path.capture_id}/declined': {
    post: {
      summary: 'Capture declined notification',
      description: 'Notification sent when capture for authorization is declined.',
      operationId: 'captures.declined.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Capture Declined Event',
              description: 'Webhook event notification for capture declined.',
              properties: {
                id: {
                  type: 'string',
                  description: 'The ID of the webhook event notification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                event_version: {
                  type: 'string',
                  description: 'The version of the event.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                create_time: {
                  description: 'The date and time when the webhook event notification was created.',
                  allOf: [DateTimeSchema],
                },
                resource_type: {
                  type: 'string',
                  description:
                    'The name of the resource related to the webhook notification event.',
                  minLength: 1,
                  maxLength: 100,
                  pattern: '^.*$',
                },
                resource_version: {
                  type: 'string',
                  description: 'The version of the resource.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                event_type: {
                  type: 'string',
                  description: 'The event that triggered the webhook event notification.',
                  enum: ['PAYMENT.CAPTURE.DECLINED'],
                },
                summary: {
                  type: 'string',
                  description: 'A summary description for the event notification.',
                  minLength: 1,
                  maxLength: 500,
                  pattern: '^.*$',
                },
                resource: { allOf: [Capture2Schema] },
                links: {
                  type: 'array',
                  description: 'An array of request-related HATEOAS links.',
                  minItems: 1,
                  maxItems: 10,
                  items: LinkDescription2Schema,
                },
              },
            },
            examples: {
              capture_declined: {
                summary: 'Capture declined event',
                description: 'Webhook notification when capture for authorization is declined.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972021E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.CAPTURE.DECLINED',
                  event_version: '1.0',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  summary: 'A payment capture for $ 50.0 USD was declined.',
                  resource: {
                    id: '40222075YX552741V',
                    status: 'DECLINED',
                    amount: { currency_code: 'USD', value: '50.00' },
                    final_capture: false,
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    disbursement_mode: 'INSTANT',
                    seller_receivable_breakdown: {
                      gross_amount: { currency_code: 'USD', value: '50.00' },
                      paypal_fee: { currency_code: 'USD', value: '2.24' },
                      net_amount: { currency_code: 'USD', value: '47.76' },
                    },
                    invoice_id: '1663785654',
                    supplementary_data: {
                      related_ids: {
                        order_id: '6AY135578D653613P',
                        authorization_id: '3U5721406T774122W',
                      },
                    },
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/40222075YX552741V',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/3U5721406T774122W',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972021E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972021E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const

export const CapturePendingKycIncompleteCallback = {
  'captures/{$request.path.capture_id}/pending': {
    post: {
      summary: 'Capture pending KYC incomplete notification',
      description:
        'Notification sent when capture a sale order for a merchant with incomplete KYC status, and the partner is enabled for Progressive Onboarding.',
      operationId: 'captures.pending.kyc_incomplete.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Capture Pending KYC Incomplete Event',
              description: 'Webhook event notification for capture pending due to incomplete KYC.',
              properties: {
                id: {
                  type: 'string',
                  description: 'The ID of the webhook event notification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                event_version: {
                  type: 'string',
                  description: 'The version of the event.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                create_time: {
                  description: 'The date and time when the webhook event notification was created.',
                  allOf: [DateTimeSchema],
                },
                resource_type: {
                  type: 'string',
                  description:
                    'The name of the resource related to the webhook notification event.',
                  minLength: 1,
                  maxLength: 100,
                  pattern: '^.*$',
                },
                resource_version: {
                  type: 'string',
                  description: 'The version of the resource.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                event_type: {
                  type: 'string',
                  description: 'The event that triggered the webhook event notification.',
                  enum: ['PAYMENT.CAPTURE.PENDING'],
                },
                summary: {
                  type: 'string',
                  description: 'A summary description for the event notification.',
                  minLength: 1,
                  maxLength: 500,
                  pattern: '^.*$',
                },
                resource: { allOf: [Capture2Schema] },
                links: {
                  type: 'array',
                  description: 'An array of request-related HATEOAS links.',
                  minItems: 1,
                  maxItems: 10,
                  items: LinkDescription2Schema,
                },
              },
            },
            examples: {
              capture_pending_kyc_incomplete: {
                summary: 'Capture pending KYC incomplete event',
                description:
                  'Webhook notification when capture a sale order for a merchant with incomplete KYC status.',
                value: {
                  id: 'WH-36845715LW9646800-7FJ097926K9003132',
                  event_version: '1.0',
                  create_time: '2025-07-08T22:07:56.096Z',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.PENDING',
                  summary: 'Payment pending for $ 80.0 USD',
                  resource: {
                    id: '30N459334R4656637',
                    amount: { currency_code: 'USD', value: '80.00' },
                    final_capture: true,
                    seller_protection: { status: 'NOT_ELIGIBLE' },
                    disbursement_mode: 'INSTANT',
                    status: 'PENDING',
                    status_details: { reason: 'KYC_HOLD' },
                    processor_response: { avs_code: 'A', cvv_code: 'S', response_code: '0000' },
                    supplementary_data: { related_ids: { order_id: '9XF68199B43440616' } },
                    payee: { merchant_id: '972Y8QJUSCK3W' },
                    create_time: '2025-07-08T22:07:50Z',
                    update_time: '2025-07-08T22:07:50Z',
                    links: [
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/payments/captures/30N459334R4656637',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/payments/captures/30N459334R4656637/refund',
                        rel: 'refund',
                        method: 'POST',
                      },
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/checkout/orders/9XF68199B43440616',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                    network_transaction_reference: { id: '752835256460198', network: 'VISA' },
                  },
                  links: [
                    {
                      href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:14084/v1/notifications/webhooks-events/WH-36845715LW9646800-7FJ097926K9003132',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:14084/v1/notifications/webhooks-events/WH-36845715LW9646800-7FJ097926K9003132/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const

export const AuthorizationVoidedCallback = {
  'authorizations/{$request.path.authorization_id}/void': {
    post: {
      summary: 'Authorization voided notification',
      description: 'Notification sent when the authorization is voided.',
      operationId: 'authorizations.voided.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Authorization Voided Event',
              description: 'Webhook event notification for authorization voided.',
              properties: {
                id: {
                  type: 'string',
                  description: 'The ID of the webhook event notification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                event_version: {
                  type: 'string',
                  description: 'The version of the event.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                create_time: {
                  description: 'The date and time when the webhook event notification was created.',
                  allOf: [DateTimeSchema],
                },
                resource_type: {
                  type: 'string',
                  description:
                    'The name of the resource related to the webhook notification event.',
                  minLength: 1,
                  maxLength: 100,
                  pattern: '^.*$',
                },
                resource_version: {
                  type: 'string',
                  description: 'The version of the resource.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                event_type: {
                  type: 'string',
                  description: 'The event that triggered the webhook event notification.',
                  enum: ['PAYMENT.AUTHORIZATION.VOIDED'],
                },
                summary: {
                  type: 'string',
                  description: 'A summary description for the event notification.',
                  minLength: 1,
                  maxLength: 500,
                  pattern: '^.*$',
                },
                resource: { allOf: [Authorization2Schema] },
                links: {
                  type: 'array',
                  description: 'An array of request-related HATEOAS links.',
                  minItems: 1,
                  maxItems: 10,
                  items: LinkDescription2Schema,
                },
              },
            },
            examples: {
              authorization_voided: {
                summary: 'Authorization voided event',
                description: 'Webhook notification when the authorization is voided.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972020E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.AUTHORIZATION.VOIDED',
                  event_version: '1.0',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  summary: 'A payment authorization was voided',
                  resource: {
                    id: '3C679366HH908993F',
                    status: 'VOIDED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    supplementary_data: { related_ids: { order_id: '6AY135578D653613P' } },
                    expiration_time: '2022-10-20T18:40:22Z',
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const

export const AuthorizationVoidedExpiredCallback = {
  'authorizations/{$request.path.authorization_id}/void-expired': {
    post: {
      summary: 'Authorization voided due to expiry notification',
      description: 'Notification sent when the authorization is voided due to expiry.',
      operationId: 'authorizations.voided.expired.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Authorization Voided Expired Event',
              description: 'Webhook event notification for authorization voided due to expiry.',
              properties: {
                id: {
                  type: 'string',
                  description: 'The ID of the webhook event notification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                event_version: {
                  type: 'string',
                  description: 'The version of the event.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                create_time: {
                  description: 'The date and time when the webhook event notification was created.',
                  allOf: [DateTimeSchema],
                },
                resource_type: {
                  type: 'string',
                  description:
                    'The name of the resource related to the webhook notification event.',
                  minLength: 1,
                  maxLength: 100,
                  pattern: '^.*$',
                },
                resource_version: {
                  type: 'string',
                  description: 'The version of the resource.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                event_type: {
                  type: 'string',
                  description: 'The event that triggered the webhook event notification.',
                  enum: ['PAYMENT.AUTHORIZATION.VOIDED'],
                },
                summary: {
                  type: 'string',
                  description: 'A summary description for the event notification.',
                  minLength: 1,
                  maxLength: 500,
                  pattern: '^.*$',
                },
                resource: { allOf: [Authorization2Schema] },
                links: {
                  type: 'array',
                  description: 'An array of request-related HATEOAS links.',
                  minItems: 1,
                  maxItems: 10,
                  items: LinkDescription2Schema,
                },
              },
            },
            examples: {
              authorization_voided_expired: {
                summary: 'Authorization voided due to expiry event',
                description: 'Webhook notification when the authorization is voided due to expiry.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972020E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.AUTHORIZATION.VOIDED',
                  event_version: '1.0',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  summary: 'A payment authorization was expired',
                  resource: {
                    id: '3C679366HH908993F',
                    status: 'VOIDED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    supplementary_data: { related_ids: { order_id: '6AY135578D653613P' } },
                    expiration_time: '2022-10-20T18:40:22Z',
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const

export const CaptureRefundedCallback = {
  'captures/{$request.path.capture_id}/refunds': {
    post: {
      summary: 'Capture refunded notification',
      description: 'Notification sent when a capture is refunded.',
      operationId: 'captures.refunded.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Capture Refunded Event',
              description: 'Webhook event notification for capture refunded.',
              properties: {
                id: {
                  type: 'string',
                  description: 'The ID of the webhook event notification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                event_version: {
                  type: 'string',
                  description: 'The version of the event.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                create_time: {
                  description: 'The date and time when the webhook event notification was created.',
                  allOf: [DateTimeSchema],
                },
                resource_type: {
                  type: 'string',
                  description:
                    'The name of the resource related to the webhook notification event.',
                  minLength: 1,
                  maxLength: 100,
                  pattern: '^.*$',
                },
                resource_version: {
                  type: 'string',
                  description: 'The version of the resource.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                event_type: {
                  type: 'string',
                  description: 'The event that triggered the webhook event notification.',
                  enum: ['PAYMENT.CAPTURE.REFUNDED'],
                },
                summary: {
                  type: 'string',
                  description: 'A summary description for the event notification.',
                  minLength: 1,
                  maxLength: 500,
                  pattern: '^.*$',
                },
                resource: { allOf: [RefundSchema] },
                links: {
                  type: 'array',
                  description: 'An array of request-related HATEOAS links.',
                  minItems: 1,
                  maxItems: 10,
                  items: LinkDescription2Schema,
                },
              },
            },
            examples: {
              capture_refunded: {
                summary: 'Capture refunded event',
                description: 'Webhook notification when a capture is refunded.',
                value: {
                  id: 'WH-3UE850097C805102A-18305212AB1299210',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:34:27.088Z',
                  resource_type: 'refund',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.REFUNDED',
                  summary: 'A $ 5.0 USD capture payment was refunded',
                  resource: {
                    seller_payable_breakdown: {
                      total_refunded_amount: { value: '5.00', currency_code: 'USD' },
                      paypal_fee: { value: '0.00', currency_code: 'USD' },
                      gross_amount: { value: '5.00', currency_code: 'USD' },
                      net_amount: { value: '5.00', currency_code: 'USD' },
                    },
                    amount: { value: '5.00', currency_code: 'USD' },
                    update_time: '2022-10-27T15:34:22-07:00',
                    create_time: '2022-10-27T15:34:22-07:00',
                    invoice_id: '1666910062',
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/refunds/3NG36268BJ600681V',
                      },
                      {
                        method: 'GET',
                        rel: 'up',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E',
                      },
                    ],
                    id: '3NG36268BJ600681V',
                    note_to_payer: 'Defective product',
                    status: 'COMPLETED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-3UE850097C805102A-18305212AB1299210',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-3UE850097C805102A-18305212AB1299210/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const

export const RefundCompletedCallback = {
  'refunds/{$request.path.refund_id}': {
    post: {
      summary: 'Refund completed notification',
      description: 'Notification sent when non referenced credit request have been processed.',
      operationId: 'refunds.completed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Refund Completed Event',
              description: 'Webhook event notification for refund completed.',
              properties: {
                id: {
                  type: 'string',
                  description: 'The ID of the webhook event notification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                event_version: {
                  type: 'string',
                  description: 'The version of the event.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                create_time: {
                  description: 'The date and time when the webhook event notification was created.',
                  allOf: [DateTimeSchema],
                },
                resource_type: {
                  type: 'string',
                  description:
                    'The name of the resource related to the webhook notification event.',
                  minLength: 1,
                  maxLength: 100,
                  pattern: '^.*$',
                },
                resource_version: {
                  type: 'string',
                  description: 'The version of the resource.',
                  minLength: 1,
                  maxLength: 50,
                  pattern: '^.*$',
                },
                event_type: {
                  type: 'string',
                  description: 'The event that triggered the webhook event notification.',
                  enum: ['PAYMENT.REFUND.COMPLETED'],
                },
                summary: {
                  type: 'string',
                  description: 'A summary description for the event notification.',
                  minLength: 1,
                  maxLength: 500,
                  pattern: '^.*$',
                },
                resource: { allOf: [RefundSchema] },
                links: {
                  type: 'array',
                  description: 'An array of request-related HATEOAS links.',
                  minItems: 1,
                  maxItems: 10,
                  items: LinkDescription2Schema,
                },
              },
            },
            examples: {
              refund_completed: {
                summary: 'Refund completed event',
                description:
                  'Webhook notification when non referenced credit request have been processed.',
                value: {
                  id: 'WH-COC11055RA711503B-4YM959094A144403T',
                  create_time: '2019-12-05T21:21:49.000Z',
                  event_type: 'PAYMENT.REFUND.COMPLETED',
                  resource_type: 'refund',
                  resource_version: '2.0',
                  summary: 'Non Referenced Credit Completed',
                  resource: {
                    id: '1JU08902781691411',
                    amount: { value: '10.99', currency_code: 'USD' },
                    status: 'COMPLETED',
                    note_to_payer: 'Defective product',
                    seller_payable_breakdown: {
                      gross_amount: { value: '10.99', currency_code: 'USD' },
                      paypal_fee: { value: '0', currency_code: 'USD' },
                      net_amount: { value: '10.99', currency_code: 'USD' },
                      total_refunded_amount: { value: '10.99', currency_code: 'USD' },
                    },
                    create_time: '2019-11-18T11:24:19Z',
                    update_time: '2018-11-18T11:24:19Z',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api.paypal.com/v2/payments/refunds/1JU08902781691411',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api.paypal.com/v1/notifications/webhooks-events/WH-COC11055RA711503B-4YM959094A144403T',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api.paypal.com/v1/notifications/webhooks-events/WH-COC11055RA711503B-4YM959094A144403T/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                  event_version: '1.0',
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const

export const VerificationVerifiedCallback = {
  'verifications/{$request.path.id}': {
    post: {
      summary: 'Payment verification verified notification',
      description: 'Notification sent when payment verification has been verified.',
      operationId: 'verifications.verified.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Verification Verified Event',
              description: 'Webhook event notification for payment verification verified.',
              properties: {
                context_id: {
                  type: 'string',
                  description: 'The context ID for the payment verification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                idempotent: {
                  type: 'boolean',
                  description: 'Indicates if the operation is idempotent.',
                },
              },
            },
            examples: {
              verification_verified: {
                summary: 'Payment verification verified event',
                description: 'Webhook notification when payment verification has been verified.',
                value: {
                  context_id: '50K38686VU458603L',
                  payment: {
                    payment_id: '50K38686VU458603L',
                    status: 'COMPLETED',
                    intent: 'VERIFICATION',
                    payment_source: {
                      card: {
                        name: '**********',
                        expiry: '2029-02',
                        last_digits: '9107',
                        type: 'DEBIT',
                        bin_details: {
                          bin: '41252417',
                          issuing_bank: 'BPCE',
                          bin_country_code: 'FR',
                          products: [
                            'ELECTRONIC',
                            'GOLD',
                            'CONSUMER',
                            'NON_ELECTRONIC',
                            'CASH_WITHDRAWAL',
                          ],
                        },
                        available_networks: ['VISA'],
                        billing_address: {
                          address_line_1: '**********',
                          admin_area_2: '**********',
                          postal_code: '**********',
                          country_code: 'FR',
                        },
                      },
                    },
                    verification: {
                      verification_status: 'VERIFIED',
                      verification_id: '8P908649EK0538737',
                      network_transaction_reference: { id: '385195638562731', network: 'VISA' },
                    },
                    amount: { currency_code: 'EUR', value: '0.00' },
                    transaction_context: {},
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/payment/50K38686VU458603L',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.paypal.com/v2/payments/verification/8P908649EK0538737',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  idempotent: false,
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/payment',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const

export const VerificationFailedCallback = {
  'verifications/{$request.path.id}/failed': {
    post: {
      summary: 'Payment verification failed notification',
      description: 'Notification sent when payment verification has failed.',
      operationId: 'verifications.failed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              title: 'Verification Failed Event',
              description: 'Webhook event notification for payment verification failed.',
              properties: {
                context_id: {
                  type: 'string',
                  description: 'The context ID for the payment verification.',
                  minLength: 1,
                  maxLength: 255,
                  pattern: '^.*$',
                },
                idempotent: {
                  type: 'boolean',
                  description: 'Indicates if the operation is idempotent.',
                },
              },
            },
            examples: {
              verification_failed: {
                summary: 'Payment verification failed event',
                description: 'Webhook notification when payment verification has failed.',
                value: {
                  context_id: '3DT72694M7836131K',
                  payment: {
                    payment_id: '3DT72694M7836131K',
                    status: 'COMPLETED',
                    intent: 'VERIFICATION',
                    payment_source: {
                      card: {
                        name: '**********',
                        expiry: '2029-02',
                        last_digits: '6514',
                        type: 'DEBIT',
                        bin_details: {
                          bin: '47666427',
                          issuing_bank: 'CAIXABANK SA',
                          bin_country_code: 'ES',
                          products: ['CONSUMER'],
                        },
                        available_networks: ['VISA'],
                        billing_address: {
                          address_line_1: '**********',
                          admin_area_2: '**********',
                          postal_code: '**********',
                          country_code: 'FR',
                        },
                      },
                    },
                    verification: {
                      verification_status: 'FAILED',
                      verification_id: '3Y969738N8657733W',
                    },
                    amount: { currency_code: 'EUR', value: '0.00' },
                    transaction_context: {},
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/payment/3DT72694M7836131K',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.paypal.com/v2/payments/verification/3Y969738N8657733W',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  idempotent: false,
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: ErrorSchema,
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/payment',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': _500ErrorResponseResponseSchema,
      },
    },
  },
} as const
