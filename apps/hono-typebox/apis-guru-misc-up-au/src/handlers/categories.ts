import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    tbValidator('query', Type.Object({ 'filter[parent]': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
