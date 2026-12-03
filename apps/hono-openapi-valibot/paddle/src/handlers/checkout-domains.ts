import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  CheckoutDomainApprovalStatusQuerySchema,
  CheckoutDomainSchema,
  CheckoutDomainVerifyPaymentMethodSchema,
} from '../components'

export const checkoutDomainsHandler = new Hono()
  .get(
    '/checkout-domains',
    describeRoute({
      operationId: 'list-checkout-domains',
      summary: 'List checkout domains',
      description:
        'Returns a paginated list of checkout domains submitted for your account. Use the query parameters to page through results.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ data: v.array(CheckoutDomainSchema), meta: PaginatedMetaSchema }),
              ),
              examples: {
                'List checkout domains (200)': {
                  summary: 'List checkout domains (200)',
                  value: {
                    data: [
                      {
                        id: 'chedom_01j2abc3def4ghi5jkl6mno7pq',
                        domain: 'app.example.com',
                        status: 'approved',
                        payment_method_verification: { apple_pay: { status: 'verified' } },
                        created_at: '2026-03-04T12:00:00.000Z',
                        updated_at: '2026-03-04T14:30:00.000Z',
                      },
                      {
                        id: 'chedom_01k9zyx8wvu7tsp5qra4lkj2mn',
                        domain: 'store.example.net',
                        status: 'pending_review',
                        payment_method_verification: { apple_pay: { status: 'unverified' } },
                        created_at: '2026-04-10T15:20:00.000Z',
                        updated_at: '2026-04-10T16:45:00.000Z',
                      },
                    ],
                    meta: {
                      request_id: 'e7f2d619-3c84-4a5e-9f10-2b48c7d0e3f1',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/checkout-domains?after=chedom_01j2abc3def4ghi5jkl6mno7pq&per_page=50',
                        has_more: false,
                        estimated_total: 2,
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
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Checkout domains'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/checkout-domains/list-checkout-domains',
        description: 'List checkout domains',
      },
    }),
    validator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        domain: v.optional(v.string()),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CheckoutDomainApprovalStatusQuerySchema),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout-domains/:domain_id',
    describeRoute({
      operationId: 'get-checkout-domain',
      summary: 'Get a checkout domain',
      description:
        "Returns a checkout domain using its ID. The response includes the domain's approval status and payment method verification details.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(v.object({ data: CheckoutDomainSchema, meta: MetaSchema })),
              examples: {
                'Get a checkout domain (200)': {
                  summary: 'Get a checkout domain (200)',
                  value: {
                    data: {
                      id: 'chedom_01j2abc3def4ghi5jkl6mno7pq',
                      domain: 'app.example.com',
                      status: 'approved',
                      payment_method_verification: { apple_pay: { status: 'verified' } },
                      created_at: '2026-03-04T12:00:00.000Z',
                      updated_at: '2026-03-04T14:30:00.000Z',
                    },
                    meta: { request_id: 'b15ec92e-8688-40d4-a04d-f44cbec93355' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Checkout domains'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/checkout-domains/get-checkout-domain',
        description: 'Get a checkout domain',
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkout-domains/:domain_id',
    describeRoute({
      operationId: 'delete-checkout-domain',
      summary: 'Delete a checkout domain',
      description:
        'Deletes a checkout domain using its ID.\n\nDeleted checkout domains are no longer able to be used to load checkouts for your account.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Checkout domains'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/checkout-domains/delete-checkout-domain',
        description: 'Delete a checkout domain',
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checkout-domains/:domain_id/verify-payment-method',
    describeRoute({
      operationId: 'verify-checkout-domain-payment-method',
      summary: 'Verify a payment method for a checkout domain',
      description:
        'Triggers payment method verification for a checkout domain. Currently supports Apple Pay only.\n\nBefore verifying, the checkout domain must be in `approved` status and the domain association file must be correctly hosted.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(v.object({ data: CheckoutDomainSchema, meta: MetaSchema })),
              examples: {
                'Verify a payment method for a checkout domain (200)': {
                  summary: 'Verify a payment method for a checkout domain (200)',
                  value: {
                    data: {
                      id: 'chedom_01kkertpke0gv2t61p1pq8v23x',
                      domain: 'app.example.com',
                      status: 'approved',
                      payment_method_verification: { apple_pay: { status: 'verified' } },
                      created_at: '2026-03-04T12:00:00.000Z',
                      updated_at: '2026-03-06T10:00:00.000Z',
                    },
                    meta: { request_id: 'a94b2e05-1d73-4f6c-8e3a-5c61b9d72f88' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Checkout domains'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/checkout-domains/verify-checkout-domain-payment-method',
        description: 'Verify a payment method for a checkout domain',
      },
    }),
    validator('param', v.object({ domain_id: v.string() })),
    validator('json', CheckoutDomainVerifyPaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
