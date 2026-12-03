import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'external_customer_id?': 'string',
        'invoice_id?': 'string.uuid',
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
    validator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
