import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(PaymentServiceProviderCredentialCreateSchema) },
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
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentServiceProviderCredentialSchema),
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
            'application/json': { schema: resolver(PaymentServiceProviderCredentialReadSchema) },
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
