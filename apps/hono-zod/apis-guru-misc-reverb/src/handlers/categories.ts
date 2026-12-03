import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get('/categories/flat', (c) => { throw new Error('Not implemented') })
  .get('/categories/taxonomy', (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:product_type/:category',
    sValidator('param', z.object({ product_type: z.string(), category: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:uuid', sValidator('param', z.object({ uuid: z.string() })), (c) => { throw new Error('Not implemented') })
