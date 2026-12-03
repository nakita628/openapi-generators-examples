import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const keyHandler = new Hono()
  .post('/key', (c) => { throw new Error('Not implemented') })
  .delete(
    '/key',
    sValidator(
      'query',
      v.object({ email: v.string(), phone: v.string(), code: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/key/:PK', sValidator('param', v.object({ PK: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/key/:PK', sValidator('param', v.object({ PK: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/key/:PK', sValidator('param', v.object({ PK: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/key/:PK',
    sValidator('param', v.object({ PK: v.string() })),
    sValidator('query', v.object({ secret: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on('HEAD', '/key/:PK', sValidator('param', v.object({ PK: v.string() })), (c) => { throw new Error('Not implemented') })
