import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CachePostRequestSchema } from '../components'

export const cacheHandler = new Hono()
  .post('/cache', sValidator('json', CachePostRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/cache/:nonce',
    sValidator(
      'param',
      v.object({
        nonce: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
