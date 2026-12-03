import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Authorize',
    sValidator(
      'query',
      v.object({
        code: v.string(),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/QuickConnect/Connect', sValidator('query', v.object({ secret: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Enabled', (c) => { throw new Error('Not implemented') })
  .post('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
