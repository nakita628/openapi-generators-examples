import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getAttributePoolHandler = new Hono()
  .get(
    '/getAttributePool',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getAttributePool',
    tbValidator('query', Type.Object({ padID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
