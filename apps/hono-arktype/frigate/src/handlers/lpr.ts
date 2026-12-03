import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const lprHandler = new Hono().put(
  '/lpr/reprocess',
  sValidator('query', type({ event_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
