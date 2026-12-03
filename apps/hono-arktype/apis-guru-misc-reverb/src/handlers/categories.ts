import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get('/categories/flat', (c) => { throw new Error('Not implemented') })
  .get('/categories/taxonomy', (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:product_type/:category',
    sValidator('param', type({ product_type: 'string', category: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:uuid', sValidator('param', type({ uuid: 'string' })), (c) => { throw new Error('Not implemented') })
