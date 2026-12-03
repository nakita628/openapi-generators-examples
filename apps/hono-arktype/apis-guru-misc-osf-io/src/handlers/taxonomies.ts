import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const taxonomiesHandler = new Hono()
  .get('/taxonomies/', (c) => { throw new Error('Not implemented') })
  .get('/taxonomies/:taxonomy_id/', sValidator('param', type({ taxonomy_id: 'string' })), (c) => { throw new Error('Not implemented') })
