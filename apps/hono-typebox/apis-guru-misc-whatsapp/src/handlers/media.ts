import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const mediaHandler = new Hono()
  .post('/media', (c) => { throw new Error('Not implemented') })
  .get('/media/:MediaId', tbValidator('param', Type.Object({ MediaId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/media/:MediaId',
    tbValidator('param', Type.Object({ MediaId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
