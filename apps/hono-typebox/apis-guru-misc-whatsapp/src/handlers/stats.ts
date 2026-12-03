import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const statsHandler = new Hono()
  .get(
    '/stats/app',
    tbValidator('query', Type.Object({ format: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/db',
    tbValidator('query', Type.Object({ format: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
