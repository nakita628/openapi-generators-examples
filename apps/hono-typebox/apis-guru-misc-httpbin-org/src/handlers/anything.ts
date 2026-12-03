import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const anythingHandler = new Hono()
  .get('/anything', (c) => { throw new Error('Not implemented') })
  .put('/anything', (c) => { throw new Error('Not implemented') })
  .post('/anything', (c) => { throw new Error('Not implemented') })
  .delete('/anything', (c) => { throw new Error('Not implemented') })
  .patch('/anything', (c) => { throw new Error('Not implemented') })
  .on('TRACE', '/anything', (c) => { throw new Error('Not implemented') })
  .get(
    '/anything/:anything',
    tbValidator('param', Type.Object({ anything: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/:anything',
    tbValidator('param', Type.Object({ anything: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/:anything',
    tbValidator('param', Type.Object({ anything: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/anything/:anything',
    tbValidator('param', Type.Object({ anything: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/:anything',
    tbValidator('param', Type.Object({ anything: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/anything/:anything',
    tbValidator('param', Type.Object({ anything: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
