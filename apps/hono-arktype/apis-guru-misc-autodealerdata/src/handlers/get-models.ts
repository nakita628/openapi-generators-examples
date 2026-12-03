import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getModelsHandler = new Hono().get(
  '/getModels',
  sValidator('query', type({ jwt: 'string', brandName: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
