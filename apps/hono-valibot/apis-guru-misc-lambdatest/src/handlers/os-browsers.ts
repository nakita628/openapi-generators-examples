import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const osBrowsersHandler = new Hono().get(
  '/os-browsers',
  sValidator('query', v.partial(v.object({ os: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
