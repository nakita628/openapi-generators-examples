import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listPriceHandler = new Hono().get(
  '/listPrice',
  sValidator('query', type({ jwt: 'string', brandName: 'string', 'regionName?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
