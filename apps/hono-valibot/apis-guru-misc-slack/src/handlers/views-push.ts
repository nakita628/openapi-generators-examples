import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const viewsPushHandler = new Hono().get(
  '/views.push',
  sValidator('query', v.object({ trigger_id: v.string(), view: v.string() })),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
