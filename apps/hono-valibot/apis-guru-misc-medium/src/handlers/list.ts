import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listHandler = new Hono()
  .get(
    '/list/:list_id',
    sValidator(
      'param',
      v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/articles',
    sValidator(
      'param',
      v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/responses',
    sValidator(
      'param',
      v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
