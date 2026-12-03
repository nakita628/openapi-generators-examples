import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CollectionResponsePaymentLinkResponseForwardPagingSchema,
  PaymentLinkCreateRequestSchema,
  PaymentLinkResponseSchema,
  PaymentLinkUpdateRequestSchema,
  ErrorResponse,
} from '../components'

export const commerceHandler = new Hono()
  .get(
    '/commerce/payment-links/2026-09/payment-links',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve all payment links',
      description:
        'Retrieve a list of payment links from your HubSpot account. This endpoint allows you to filter and sort payment links based on various criteria such as creation and update timestamps. It supports pagination and can include archived payment links if specified.',
      operationId: 'get-/commerce/payment-links/2026-09/payment-links',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponsePaymentLinkResponseForwardPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['commerce.payment_links.read'] }],
    }),
    validator(
      'query',
      type({
        'after?': 'string',
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdAfter?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'createdAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'createdBefore?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
        'updatedAfter?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'updatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'updatedBefore?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/payment-links/2026-09/payment-links',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create a payment link',
      description:
        'Create a new payment link in your HubSpot account. This endpoint allows you to specify various attributes for the payment link, such as accepted payment methods, currency, and additional form fields. The payment link can be configured for one-time use and can also collect shipping and billing addresses. This operation requires a valid JSON request body. Some defaults will be applied if no value provided.',
      operationId: 'post-/commerce/payment-links/2026-09/payment-links',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': { schema: resolver(PaymentLinkResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['commerce.payment_links.write'] }],
    }),
    validator('json', PaymentLinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve payment link',
      description:
        'Retrieve details of a specific payment link using its unique identifier. This endpoint allows you to access information about the payment link, including its status and configuration. It is useful for checking the current settings or status of a payment link in your HubSpot account.',
      operationId: 'get-/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PaymentLinkResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['commerce.payment_links.read'] }],
    }),
    validator('param', type({ paymentLinkId: 'string' })),
    validator(
      'query',
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete a payment link',
      description:
        'Delete a specific payment link in your HubSpot account. This operation is irreversible and will remove the payment link identified by the provided ID. Use this endpoint to manage and clean up payment links that are no longer needed.',
      operationId: 'delete-/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['commerce.payment_links.delete'] }],
    }),
    validator('param', type({ paymentLinkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update a payment link',
      description: 'Update a payment link by ID.',
      operationId:
        'patch-/commerce/payment-links/2026-09/payment-links/{paymentLinkId}_/commerce/payment-links/2026-09-beta/payment-links/{paymentLinkId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PaymentLinkResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['commerce.payment_links.write'] }],
    }),
    validator('param', type({ paymentLinkId: 'string' })),
    validator('json', PaymentLinkUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
