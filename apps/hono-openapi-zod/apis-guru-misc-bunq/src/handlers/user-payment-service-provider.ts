import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UserPaymentServiceProviderReadSchema, GenericErrorResponse } from '../components'

export const userPaymentServiceProviderHandler = new Hono().get(
  '/user-payment-service-provider/:itemId',
  describeRoute({
    description: 'Used to view UserPaymentServiceProvider for session creation.',
    operationId: 'READ_UserPaymentServiceProvider',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(UserPaymentServiceProviderReadSchema) } },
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
