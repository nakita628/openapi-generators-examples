import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, ErrorLimitSchema, OrderSchema, OrderListSchema } from '../components'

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

export const v1Handler = new Hono()
  .get(
    '/v1/orders',
    describeRoute({
      description:
        '<strong>API Resellers</strong><ul><li>This endpoint does not support subaccounts and therefore API Resellers should not supply an X-Shopper-Id header</li></ul>',
      operationId: 'list',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(OrderListSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(OrderListSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrderListSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(OrderListSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(OrderListSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary:
        'Retrieve a list of orders for the authenticated shopper. Only one filter may be used at a time',
      tags: ['v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          periodStart: Type.Optional(Type.String()),
          periodEnd: Type.Optional(Type.String()),
          domain: Type.Optional(Type.String()),
          productGroupId: Type.Optional(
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
          paymentProfileId: Type.Optional(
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
          parentOrderId: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('createdAt'),
                Type.Literal('-createdAt'),
                Type.Literal('orderId'),
                Type.Literal('-orderId'),
                Type.Literal('pricing.total'),
                Type.Literal('-pricing.total'),
              ],
              { default: '-createdAt' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-shopper-id': Type.Optional(Type.String()),
          'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderId',
    describeRoute({
      description:
        '<strong>API Resellers</strong><ul><li>This endpoint does not support subaccounts and therefore API Resellers should not supply an X-Shopper-Id header</li></ul>',
      operationId: 'get',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(OrderSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(OrderSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrderSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(OrderSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(OrderSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Retrieve details for specified order',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-shopper-id': Type.Optional(Type.String()),
          'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
