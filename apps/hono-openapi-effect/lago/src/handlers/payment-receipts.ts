import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentReceiptsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentReceiptSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
