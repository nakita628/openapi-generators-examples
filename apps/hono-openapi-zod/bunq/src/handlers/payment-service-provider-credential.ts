import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaymentServiceProviderCredentialSchema,
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  GenericErrorResponse,
} from '../components'

export const paymentServiceProviderCredentialHandler = new Hono()
  .get(
    '/payment-service-provider-credential/:itemId',
    describeRoute({
      tags: ['payment-service-provider-credential'],
      summary: '',
      operationId: 'READ_PaymentServiceProviderCredential',
      description: 'Register a Payment Service Provider and provide credentials',
      responses: {
        '200': {
          description: 'Register a Payment Service Provider and provide credentials',
          content: {
            'application/json': { schema: resolver(PaymentServiceProviderCredentialReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'cache-control': z.string().exactOptional(),
        'user-agent': z.string(),
        'x-bunq-language': z.string().exactOptional(),
        'x-bunq-region': z.string().exactOptional(),
        'x-bunq-client-request-id': z.string().exactOptional(),
        'x-bunq-geolocation': z.string().exactOptional(),
        'x-bunq-client-authentication': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-service-provider-credential',
    describeRoute({
      tags: ['payment-service-provider-credential'],
      summary: '',
      operationId: 'CREATE_PaymentServiceProviderCredential',
      description: 'Register a Payment Service Provider and provide credentials',
      responses: {
        '200': {
          description: 'Register a Payment Service Provider and provide credentials',
          content: {
            'application/json': { schema: resolver(PaymentServiceProviderCredentialCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'header',
      z.object({
        'cache-control': z.string().exactOptional(),
        'user-agent': z.string(),
        'x-bunq-language': z.string().exactOptional(),
        'x-bunq-region': z.string().exactOptional(),
        'x-bunq-client-request-id': z.string().exactOptional(),
        'x-bunq-geolocation': z.string().exactOptional(),
        'x-bunq-client-authentication': z.string(),
      }),
    ),
    validator('json', PaymentServiceProviderCredentialSchema),
    (c) => { throw new Error('Not implemented') },
  )
