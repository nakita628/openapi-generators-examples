import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApiKeyCreateRequestSchema } from '../components'

export const apiKeysHandler = new Hono()
  .get('/api_keys', (c) => { throw new Error('Not implemented') })
  .post('/api_keys', sValidator('json', ApiKeyCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api_keys/:key_id',
    sValidator(
      'param',
      v.object({
        key_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
