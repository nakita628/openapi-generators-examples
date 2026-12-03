import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeySchema, ApiSecretSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search/:format',
  sValidator('param', z.object({ format: z.enum(['json', 'xml']) })),
  sValidator(
    'query',
    z.object({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: z.string(),
      request_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: ['abcdef0123456789abcdef0123456789'] })).max(10),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
