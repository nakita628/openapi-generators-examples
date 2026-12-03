import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listPadsHandler = new Hono()
  .get(
    '/listPads',
    tbValidator('query', Type.Object({ groupID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listPads',
    tbValidator('query', Type.Object({ groupID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
