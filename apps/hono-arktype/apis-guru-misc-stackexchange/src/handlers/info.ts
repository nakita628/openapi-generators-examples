import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const infoHandler = new Hono().get(
  '/info',
  sValidator('query', type({ site: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
