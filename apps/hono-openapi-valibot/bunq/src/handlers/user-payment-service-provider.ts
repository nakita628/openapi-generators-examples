import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UserPaymentServiceProviderReadSchema, GenericErrorResponse } from '../components'

export const userPaymentServiceProviderHandler = new Hono().get(
  '/user-payment-service-provider/:itemId',
  describeRoute({
    tags: ['user-payment-service-provider'],
    summary: '',
    operationId: 'READ_UserPaymentServiceProvider',
    description: 'Used to view UserPaymentServiceProvider for session creation.',
    responses: {
      '200': {
        description: 'Used to view UserPaymentServiceProvider for session creation.',
        content: { 'application/json': { schema: resolver(UserPaymentServiceProviderReadSchema) } },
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
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  validator(
    'header',
    v.object({
      'cache-control': v.optional(v.string()),
      'user-agent': v.string(),
      'x-bunq-language': v.optional(v.string()),
      'x-bunq-region': v.optional(v.string()),
      'x-bunq-client-request-id': v.optional(v.string()),
      'x-bunq-geolocation': v.optional(v.string()),
      'x-bunq-client-authentication': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
