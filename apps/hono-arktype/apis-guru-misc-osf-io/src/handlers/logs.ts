import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const logsHandler = new Hono().get(
  '/logs/:log_id/',
  sValidator('param', type({ log_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
