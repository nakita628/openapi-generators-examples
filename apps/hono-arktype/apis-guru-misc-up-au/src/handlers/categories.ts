import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesHandler = new Hono()
  .get('/categories', sValidator('query', type({ 'filter[parent]?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/categories/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
