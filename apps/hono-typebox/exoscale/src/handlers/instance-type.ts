import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const instanceTypeHandler = new Hono()
  .get(
    '/instance-type/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/instance-type', (c) => { throw new Error('Not implemented') })
