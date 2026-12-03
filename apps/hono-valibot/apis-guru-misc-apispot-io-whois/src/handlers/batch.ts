import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const batchHandler = new Hono()
  .get('/batch', (c) => { throw new Error('Not implemented') })
  .post(
    '/batch',
    sValidator(
      'json',
      v.object({
        domains: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
        ),
        operation: v.picklist(['whois', 'check']),
        options: v.optional(
          v.partial(v.object({ format: v.picklist(['raw', 'formatted', 'json']) })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/batch/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/batch/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
