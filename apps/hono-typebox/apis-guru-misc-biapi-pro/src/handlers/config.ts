import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const configHandler = new Hono()
  .get(
    '/config',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/config', (c) => { throw new Error('Not implemented') })
  .get(
    '/config/logs',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        min_date: Type.Optional(Type.String({ format: 'date' })),
        max_date: Type.Optional(Type.String({ format: 'date' })),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
