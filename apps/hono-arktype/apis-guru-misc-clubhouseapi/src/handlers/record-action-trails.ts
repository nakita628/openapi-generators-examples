import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const recordActionTrailsHandler = new Hono().post(
  '/record_action_trails',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
