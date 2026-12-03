import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PaymentServiceProviderCredentialSchema,
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  GenericErrorResponse,
} from '../components'

export const paymentServiceProviderCredentialHandler = new Hono()
  .post(
    '/payment-service-provider-credential',
    describeRoute({
      description: 'Register a Payment Service Provider and provide credentials',
      operationId: 'CREATE_PaymentServiceProviderCredential',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaymentServiceProviderCredentialCreateSchema),
              ),
            },
          },
          description: 'Register a Payment Service Provider and provide credentials',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['payment-service-provider-credential'],
    }),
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
    validator('json', Schema.toStandardSchemaV1(PaymentServiceProviderCredentialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment-service-provider-credential/:itemId',
    describeRoute({
      description: 'Register a Payment Service Provider and provide credentials',
      operationId: 'READ_PaymentServiceProviderCredential',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaymentServiceProviderCredentialReadSchema),
              ),
            },
          },
          description: 'Register a Payment Service Provider and provide credentials',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['payment-service-provider-credential'],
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
