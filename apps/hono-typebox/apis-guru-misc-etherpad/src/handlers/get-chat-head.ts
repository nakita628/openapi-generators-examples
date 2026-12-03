import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getChatHeadHandler = new Hono()
  .get(
    '/getChatHead',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHead',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
