import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cspsHandler = new Hono()
  .get('/csps', (c) => { throw new Error('Not implemented') })
  .get('/csps/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/csps/find',
    tbValidator(
      'query',
      Type.Object({ id: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/csps/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
