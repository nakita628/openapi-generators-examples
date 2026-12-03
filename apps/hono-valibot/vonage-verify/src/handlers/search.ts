import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApiKeySchema, ApiSecretSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search/:format',
  sValidator('param', v.object({ format: v.picklist(['json', 'xml']) })),
  sValidator(
    'query',
    v.object({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: v.string(),
      request_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] })),
          ),
          v.maxLength(10),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
