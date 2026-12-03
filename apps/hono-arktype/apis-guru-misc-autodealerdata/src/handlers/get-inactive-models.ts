import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getInactiveModelsHandler = new Hono().get(
  '/getInactiveModels',
  sValidator('query', type({ jwt: 'string', brandName: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
