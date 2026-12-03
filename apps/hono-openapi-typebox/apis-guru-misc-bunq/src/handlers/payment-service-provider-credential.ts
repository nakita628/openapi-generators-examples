import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaymentServiceProviderCredentialSchema,
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  GenericErrorResponse,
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
              schema: resolver(toStandardSchemaV1(PaymentServiceProviderCredentialCreateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PaymentServiceProviderCredentialSchema)),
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
              schema: resolver(toStandardSchemaV1(PaymentServiceProviderCredentialReadSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          itemId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
