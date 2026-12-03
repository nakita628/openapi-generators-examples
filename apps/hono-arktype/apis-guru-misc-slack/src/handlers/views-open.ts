import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const viewsOpenHandler = new Hono().get(
  '/views.open',
  sValidator('query', type({ trigger_id: 'string', view: 'string' })),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
