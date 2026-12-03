import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const licensesHandler = new Hono().get(
  '/licenses',
  sValidator('header', v.object({ apikey: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
