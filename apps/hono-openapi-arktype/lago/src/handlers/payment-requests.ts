import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaymentRequestsPaginatedSchema,
  PaymentRequestCreateInputSchema,
  PaymentRequestSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
  NotAllowedResponse,
} from '../components'

export const paymentRequestsHandler = new Hono()
  .get(
    '/payment_requests',
    describeRoute({
      tags: ['payment_requests'],
      summary: 'List all payment requests',
      description: 'This endpoint is used to list all existing payment requests.',
      operationId: 'findAllPaymentRequests',
      responses: {
        '200': {
          description: 'Payment requests',
          content: { 'application/json': { schema: resolver(PaymentRequestsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': 'string',
        'external_customer_id?': 'string',
        'payment_status?': "'pending' | 'failed' | 'succeeded'",
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_requests',
    describeRoute({
      tags: ['payment_requests'],
      summary: 'Create a payment request',
      description:
        'This endpoint is used to create a payment request to collect the payment of the overdue invoices of a customer.\nThis is a premium feature.',
      operationId: 'createPaymentRequest',
      responses: {
        '200': {
          description: 'Payment request created',
          content: { 'application/json': { schema: resolver(PaymentRequestSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', PaymentRequestCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_requests/:lago_id',
    describeRoute({
      tags: ['payment_requests'],
      summary: 'Retrieve a payment request',
      description: 'This endpoint retrieves a specific payment request by its ID.',
      operationId: 'findPaymentRequest',
      responses: {
        '200': {
          description: 'Payment request details',
          content: { 'application/json': { schema: resolver(PaymentRequestSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
