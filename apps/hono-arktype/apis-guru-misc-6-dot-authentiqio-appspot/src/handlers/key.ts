import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const keyHandler = new Hono()
  .post('/key', (c) => { throw new Error('Not implemented') })
  .delete(
    '/key',
    sValidator('query', type({ email: 'string', phone: 'string', 'code?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/key/:PK', sValidator('param', type({ PK: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/key/:PK', sValidator('param', type({ PK: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/key/:PK', sValidator('param', type({ PK: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/key/:PK',
    sValidator('param', type({ PK: 'string' })),
    sValidator('query', type({ secret: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on('HEAD', '/key/:PK', sValidator('param', type({ PK: 'string' })), (c) => { throw new Error('Not implemented') })
