import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateApiKeyRequestSchema, UpdateApiKeyRequestSchema } from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api-keys', sValidator('json', CreateApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api-keys/:api_key_id',
    sValidator('param', v.object({ api_key_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api-keys/:api_key_id',
    sValidator('param', v.object({ api_key_id: v.string() })),
    sValidator('json', UpdateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
