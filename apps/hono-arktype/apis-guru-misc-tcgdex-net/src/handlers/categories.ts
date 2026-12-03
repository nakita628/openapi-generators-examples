import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get('/categories/:category', sValidator('param', type({ category: 'string' })), (c) => { throw new Error('Not implemented') })
