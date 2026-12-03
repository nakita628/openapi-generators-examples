import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getweatherHandler = new Hono().get(
  '/getweather',
  sValidator('query', type({ license: 'string', city: 'string', state: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
