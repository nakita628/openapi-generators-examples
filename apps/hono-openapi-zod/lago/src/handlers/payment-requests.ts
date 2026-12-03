import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        payment_status: z
          .enum(['pending', 'failed', 'succeeded'])
          .meta({ examples: ['pending'] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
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
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
