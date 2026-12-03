import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cspsHandler = new Hono()
  .get('/csps', (c) => { throw new Error('Not implemented') })
  .get('/csps/categories', (c) => { throw new Error('Not implemented') })
  .get('/csps/find', sValidator('query', type({ 'id?': 'string', 'slug?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/csps/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
