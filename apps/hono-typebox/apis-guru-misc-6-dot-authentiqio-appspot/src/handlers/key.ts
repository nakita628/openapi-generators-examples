import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const keyHandler = new Hono()
  .post('/key', (c) => { throw new Error('Not implemented') })
  .delete(
    '/key',
    tbValidator(
      'query',
      Type.Object({
        email: Type.String(),
        phone: Type.String(),
        code: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/key/:PK', tbValidator('param', Type.Object({ PK: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put('/key/:PK', tbValidator('param', Type.Object({ PK: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/key/:PK', tbValidator('param', Type.Object({ PK: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/key/:PK',
    tbValidator('param', Type.Object({ PK: Type.String() })),
    tbValidator('query', Type.Object({ secret: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on('HEAD', '/key/:PK', tbValidator('param', Type.Object({ PK: Type.String() })), (c) => { throw new Error('Not implemented') })
