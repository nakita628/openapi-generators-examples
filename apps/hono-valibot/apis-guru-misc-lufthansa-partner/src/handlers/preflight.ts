import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  sValidator('param', v.object({ ticketnumber: v.string() })),
  sValidator('query', v.object({ emailAddress: v.string() })),
  sValidator('header', v.object({ accept: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
