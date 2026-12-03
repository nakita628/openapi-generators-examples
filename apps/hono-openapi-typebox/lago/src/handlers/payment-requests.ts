import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(PaymentRequestsPaginatedSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          currency: Type.Optional(Type.String({ examples: ['EUR'] })),
          external_customer_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          payment_status: Type.Optional(
            Type.Union(
              [Type.Literal('pending'), Type.Literal('failed'), Type.Literal('succeeded')],
              { examples: ['pending'] },
            ),
          ),
          'billing_entity_codes[]': Type.Optional(
            Type.Array(Type.String(), {
              examples: [['billing_entity_code_1', 'billing_entity_code_2']],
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
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequestSchema)) },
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
    validator('json', toStandardSchemaV1(PaymentRequestCreateInputSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequestSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
