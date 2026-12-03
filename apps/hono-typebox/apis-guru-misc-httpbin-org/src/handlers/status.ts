import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const statusHandler = new Hono()
  .get('/status/:codes', tbValidator('param', Type.Object({ codes: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put('/status/:codes', tbValidator('param', Type.Object({ codes: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/status/:codes', tbValidator('param', Type.Object({ codes: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/status/:codes', tbValidator('param', Type.Object({ codes: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch('/status/:codes', tbValidator('param', Type.Object({ codes: Type.String() })), (c) => { throw new Error('Not implemented') })
  .on(
    'TRACE',
    '/status/:codes',
    tbValidator('param', Type.Object({ codes: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
