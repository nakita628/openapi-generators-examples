import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const trackingHandler = new Hono().get(
  '/tracking/snippet',
  sValidator('query', v.object({ domain: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
