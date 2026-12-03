import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const keyHandler = new Hono()
  .post('/key', (c) => { throw new Error('Not implemented') })
  .delete(
    '/key',
    sValidator(
      'query',
      z.object({ email: z.string(), phone: z.string(), code: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/key/:PK', sValidator('param', z.object({ PK: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/key/:PK', sValidator('param', z.object({ PK: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/key/:PK', sValidator('param', z.object({ PK: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/key/:PK',
    sValidator('param', z.object({ PK: z.string() })),
    sValidator('query', z.object({ secret: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on('HEAD', '/key/:PK', sValidator('param', z.object({ PK: z.string() })), (c) => { throw new Error('Not implemented') })
