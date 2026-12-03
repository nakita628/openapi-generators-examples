import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getPadIdHandler = new Hono()
  .get(
    '/getPadID',
    tbValidator('query', Type.Object({ roID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getPadID',
    tbValidator('query', Type.Object({ roID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
