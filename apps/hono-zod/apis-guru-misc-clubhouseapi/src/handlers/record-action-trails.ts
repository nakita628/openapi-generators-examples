import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const recordActionTrailsHandler = new Hono().post(
  '/record_action_trails',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
