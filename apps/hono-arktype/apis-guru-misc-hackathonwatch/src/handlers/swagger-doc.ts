import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const swaggerDocHandler = new Hono().get(
  '/swagger_doc/:name.json',
  sValidator('param', type({ name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
