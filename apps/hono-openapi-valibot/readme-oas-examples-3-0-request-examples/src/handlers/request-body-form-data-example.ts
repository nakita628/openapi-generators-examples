import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
