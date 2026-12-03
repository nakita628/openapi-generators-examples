import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentRequestsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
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
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          payment_status: Schema.optionalKey(
            Schema.Literals(['pending', 'failed', 'succeeded']).annotate({
              jsonSchemaExamples: ['pending'],
            }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentRequestSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentRequestCreateInputSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentRequestSchema)),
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
            jsonSchemaExamples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
