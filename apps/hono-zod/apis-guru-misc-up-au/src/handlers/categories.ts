import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator('query', z.object({ 'filter[parent]': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
