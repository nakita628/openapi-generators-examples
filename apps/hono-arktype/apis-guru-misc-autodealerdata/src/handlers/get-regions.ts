import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getRegionsHandler = new Hono().get(
  '/getRegions',
  sValidator('query', type({ jwt: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
