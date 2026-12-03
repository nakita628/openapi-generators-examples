import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
