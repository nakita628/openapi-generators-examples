import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
