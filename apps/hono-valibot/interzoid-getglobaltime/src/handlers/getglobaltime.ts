import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getglobaltimeHandler = new Hono().get(
  '/getglobaltime',
  sValidator('query', v.object({ license: v.string(), locale: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
