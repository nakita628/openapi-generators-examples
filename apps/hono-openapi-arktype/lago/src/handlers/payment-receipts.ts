import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaymentReceiptsPaginatedSchema,
  PaymentReceiptSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const paymentReceiptsHandler = new Hono()
  .get(
    '/payment_receipts',
    describeRoute({
      tags: ['payment_receipts'],
      summary: 'List all payment receipts',
      description:
        'This endpoint is used to list all existing payment receipts. Payment receipts are ordered by creation date, from the most recent to the oldest.',
      operationId: 'findAllPaymentReceipts',
      responses: {
        '200': {
          description: 'Payment receipts',
          content: { 'application/json': { schema: resolver(PaymentReceiptsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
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
        'invoice_id?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_receipts/:lago_id',
    describeRoute({
      tags: ['payment_receipts'],
      summary: 'Retrieve a payment receipt',
      description: 'This endpoint retrieves a specific payment receipt.',
      operationId: 'findPaymentReceipt',
      responses: {
        '200': {
          description: 'Payment receipt',
          content: { 'application/json': { schema: resolver(PaymentReceiptSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
