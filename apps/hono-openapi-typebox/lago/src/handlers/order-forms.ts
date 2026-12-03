import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OrderFormsPaginatedSchema,
  OrderFormSchema,
  OrderFormMarkAsSignedInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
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

export const orderFormsHandler = new Hono()
  .get(
    '/order_forms',
    describeRoute({
      tags: ['order_forms'],
      summary: 'List all order forms',
      description:
        'This endpoint is used to list all existing order forms.\nThis is a premium feature.',
      operationId: 'findAllOrderForms',
      responses: {
        '200': {
          description: 'Order forms',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrderFormsPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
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
          'status[]': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('generated'),
                Type.Literal('signed'),
                Type.Literal('expired'),
                Type.Literal('voided'),
              ]),
            ),
          ),
          'customer_id[]': Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
            }),
          ),
          'number[]': Type.Optional(
            Type.Array(Type.String(), { examples: [['OF-2026-0001', 'OF-2026-0002']] }),
          ),
          'quote_number[]': Type.Optional(
            Type.Array(Type.String(), { examples: [['QT-2026-0001']] }),
          ),
          'owner_id[]': Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
            }),
          ),
          search_term: Type.Optional(Type.String({ examples: ['OF-2026'] })),
          created_at_from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2026-01-01T00:00:00Z'] }),
          ),
          created_at_to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2026-12-31T23:59:59Z'] }),
          ),
          expires_at_from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2026-01-01T00:00:00Z'] }),
          ),
          expires_at_to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2026-12-31T23:59:59Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order_forms/:lago_id',
    describeRoute({
      tags: ['order_forms'],
      summary: 'Retrieve an order form',
      description: 'This endpoint retrieves a specific order form.\nThis is a premium feature.',
      operationId: 'findOrderForm',
      responses: {
        '200': {
          description: 'Order form',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrderFormSchema)) },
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
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_forms/:lago_id/mark_as_signed',
    describeRoute({
      tags: ['order_forms'],
      summary: 'Mark an order form as signed',
      description:
        "This endpoint records the customer's signature on an order form, and creates the order that carries the quoted deal out.\nOnly a `generated` order form can be signed, so a `422` is returned once the order form has been signed, has expired or has been voided.\nAn `execute_at` landing on or after the day the quoted deal stops being executable is rejected as well, so the order can never be scheduled past the term it bills.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.",
      operationId: 'markOrderFormAsSigned',
      responses: {
        '200': {
          description: 'Order form marked as signed',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrderFormSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OrderFormMarkAsSignedInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_forms/:lago_id/void',
    describeRoute({
      tags: ['order_forms'],
      summary: 'Void an order form',
      description:
        'This endpoint voids an order form, with the `manual` reason, and cascades to the quote version it was generated from, which is voided with the `cascade_of_voided` reason.\nOnly a `generated` order form can be voided, so a `422` is returned once the order form has been signed, has expired or has already been voided.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      operationId: 'voidOrderForm',
      responses: {
        '200': {
          description: 'Order form voided',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrderFormSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
