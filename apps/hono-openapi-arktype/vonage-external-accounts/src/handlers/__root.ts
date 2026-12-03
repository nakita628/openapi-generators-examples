import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { _401ResponseSchema, GetAllAccountResponseSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'GetAllAccounts',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                '_embedded?': type(GetAllAccountResponseSchema).array(),
                '_links?': type({
                  'first?': type({ 'href?': 'string' }),
                  'last?': type({ 'href?': 'string' }),
                  'next?': type({ 'href?': 'string' }),
                  'prev?': type({ 'href?': 'string' }),
                  'self?': type({ 'href?': 'string' }),
                }),
                'page_number?': 'number.integer',
                'page_size?': 'number.integer',
              }),
            ),
          },
        },
        description: 'OK.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
        description: 'Unauthorized.',
      },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Retrieve all accounts you own',
    tags: ['Account'],
  }),
  validator(
    'query',
    type({
      'provider?': "'messenger' | 'viber_service_msg' | 'whatsapp'",
      'page_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
