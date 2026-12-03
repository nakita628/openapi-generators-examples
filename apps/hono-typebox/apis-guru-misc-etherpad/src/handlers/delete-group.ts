import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteGroupHandler = new Hono()
  .get(
    '/deleteGroup',
    tbValidator('query', Type.Object({ groupID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deleteGroup',
    tbValidator('query', Type.Object({ groupID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
