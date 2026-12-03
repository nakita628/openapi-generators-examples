import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      client_id: z.string(),
      client_secret: z.string(),
      scope: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
