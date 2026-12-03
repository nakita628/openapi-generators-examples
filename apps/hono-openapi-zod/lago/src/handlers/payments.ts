import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaymentsPaginatedSchema,
  PaymentCreateInputSchema,
  PaymentSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const paymentsHandler = new Hono()
  .get(
    '/payments',
    describeRoute({
      tags: ['payments'],
      summary: 'List all payments',
      description: 'This endpoint is used to list all payments',
      operationId: 'findAllPayments',
      responses: {
        '200': {
          description: 'Payments',
          content: { 'application/json': { schema: resolver(PaymentsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '422': UnprocessableEntityResponse,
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
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        invoice_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments',
    describeRoute({
      tags: ['payments'],
      summary: 'Create a payment',
      description: 'This endpoint is used to create a manual payment',
      operationId: 'createPayment',
      responses: {
        '200': {
          description: 'Payment created',
          content: { 'application/json': { schema: resolver(PaymentSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', PaymentCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/:lago_id',
    describeRoute({
      tags: ['payments'],
      summary: 'Retrieve a payment',
      description: 'This endpoint retrieves a specific payment by its ID.',
      operationId: 'findPayment',
      responses: {
        '200': {
          description: 'Payment details',
          content: { 'application/json': { schema: resolver(PaymentSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
