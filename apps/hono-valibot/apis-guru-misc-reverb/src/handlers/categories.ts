import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get('/categories/flat', (c) => { throw new Error('Not implemented') })
  .get('/categories/taxonomy', (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:product_type/:category',
    sValidator('param', v.object({ product_type: v.string(), category: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:uuid', sValidator('param', v.object({ uuid: v.string() })), (c) => { throw new Error('Not implemented') })
