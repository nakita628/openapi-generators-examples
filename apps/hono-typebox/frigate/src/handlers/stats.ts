import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const statsHandler = new Hono()
  .get('/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/history',
    tbValidator('query', Type.Object({ keys: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
