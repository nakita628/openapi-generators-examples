import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const globalpageloadHandler = new Hono().get(
  '/globalpageload',
  sValidator('query', type({ license: 'string', origin: 'string', url: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
