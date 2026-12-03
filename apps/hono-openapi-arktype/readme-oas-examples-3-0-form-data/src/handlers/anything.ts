import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TokenSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything',
  describeRoute({
    summary: 'Demo handling of formData',
    operationId: 'demoFormData',
    responses: {
      '200': {
        description: 'Valid Token',
        content: { 'application/json': { schema: resolver(TokenSchema) } },
      },
      '401': { description: 'Unauthorized' },
    },
  }),
  validator(
    'form',
    type({
      client_id: 'string',
      client_secret: 'string',
      'scope?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
