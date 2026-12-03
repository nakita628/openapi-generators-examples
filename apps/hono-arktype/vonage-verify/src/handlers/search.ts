import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApiKeySchema, ApiSecretSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search/:format',
  sValidator('param', type({ format: "'json' | 'xml'" })),
  sValidator(
    'query',
    type({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: 'string',
      'request_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 10')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
