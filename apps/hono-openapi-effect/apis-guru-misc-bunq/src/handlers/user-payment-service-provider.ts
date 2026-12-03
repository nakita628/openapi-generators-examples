import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { UserPaymentServiceProviderReadSchema, GenericErrorResponse } from '../components'

export const userPaymentServiceProviderHandler = new Hono().get(
  '/user-payment-service-provider/:itemId',
  describeRoute({
    description: 'Used to view UserPaymentServiceProvider for session creation.',
    operationId: 'READ_UserPaymentServiceProvider',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UserPaymentServiceProviderReadSchema)),
          },
        },
        description: 'Used to view UserPaymentServiceProvider for session creation.',
        headers: {
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
    summary: '',
    tags: ['user-payment-service-provider'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'cache-control': Schema.optionalKey(Schema.String),
        'user-agent': Schema.String,
        'x-bunq-language': Schema.optionalKey(Schema.String),
        'x-bunq-region': Schema.optionalKey(Schema.String),
        'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
        'x-bunq-geolocation': Schema.optionalKey(Schema.String),
        'x-bunq-client-authentication': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
