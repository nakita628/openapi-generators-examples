import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dagSourcesHandler = new Hono().get(
  '/dagSources/:file_token',
  sValidator('param', type({ file_token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
