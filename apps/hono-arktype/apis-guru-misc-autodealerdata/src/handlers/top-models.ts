import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const topModelsHandler = new Hono().get(
  '/topModels',
  sValidator('query', type({ jwt: 'string', 'regionName?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
