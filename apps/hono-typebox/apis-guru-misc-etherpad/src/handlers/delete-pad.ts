import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deletePadHandler = new Hono()
  .get(
    '/deletePad',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deletePad',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
