import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TokenSchema } from '../components'

export const requestBodyFormDataExampleHandler = new Hono().post(
  '/requestBody-form-data-example',
  describeRoute({
    summary: 'Demo handling of formData',
    operationId: 'demoFormData',
    responses: {
      '200': {
        description: 'Valid Token',
        content: {
          'application/json': {
            schema: resolver(TokenSchema),
            examples: {
              auth_example: {
                value: { access_token: 123, token_type: 'type456', expires_in: 789 },
              },
            },
          },
        },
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
