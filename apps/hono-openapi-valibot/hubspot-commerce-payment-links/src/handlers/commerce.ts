import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ examples: [null], default: false }),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ examples: [null], default: 20 }),
        ),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        updatedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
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
    validator(
      'param',
      v.object({ paymentLinkId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.object({
        archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ examples: [null], default: false }),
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
    validator(
      'param',
      v.object({ paymentLinkId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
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
    validator(
      'param',
      v.object({ paymentLinkId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator('json', PaymentLinkUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
