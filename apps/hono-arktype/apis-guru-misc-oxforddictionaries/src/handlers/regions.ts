import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const regionsHandler = new Hono().get(
  '/regions/:source_language',
  sValidator('param', type({ source_language: "'en'" })),
  sValidator('header', type({ app_id: 'string', app_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
