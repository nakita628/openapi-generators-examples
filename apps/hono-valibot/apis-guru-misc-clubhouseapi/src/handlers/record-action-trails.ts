import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recordActionTrailsHandler = new Hono().post(
  '/record_action_trails',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
