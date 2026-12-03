import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          invoice_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
