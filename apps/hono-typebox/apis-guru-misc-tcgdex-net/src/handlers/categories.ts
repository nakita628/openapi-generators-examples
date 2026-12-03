import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:category',
    tbValidator('param', Type.Object({ category: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
