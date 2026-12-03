import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get('/categories/flat', (c) => { throw new Error('Not implemented') })
  .get('/categories/taxonomy', (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:product_type/:category',
    tbValidator('param', Type.Object({ product_type: Type.String(), category: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:uuid', tbValidator('param', Type.Object({ uuid: Type.String() })), (c) => { throw new Error('Not implemented') })
