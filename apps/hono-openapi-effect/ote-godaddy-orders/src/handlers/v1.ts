import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, ErrorLimitSchema, OrderSchema, OrderListSchema } from '../components'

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
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(OrderListSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderListSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderListSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(OrderListSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderListSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          periodStart: Schema.optionalKey(Schema.String),
          periodEnd: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
          productGroupId: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          paymentProfileId: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          parentOrderId: Schema.optionalKey(Schema.String),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.Literals([
            'createdAt',
            '-createdAt',
            'orderId',
            '-orderId',
            'pricing.total',
            '-pricing.total',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('-createdAt'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-shopper-id': Schema.optionalKey(Schema.String),
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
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
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Resource not found',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Retrieve details for specified order',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-shopper-id': Schema.optionalKey(Schema.String),
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
