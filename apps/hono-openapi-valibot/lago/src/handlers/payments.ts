import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          external_customer_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
