import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator('query', v.partial(v.object({ 'filter[parent]': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
