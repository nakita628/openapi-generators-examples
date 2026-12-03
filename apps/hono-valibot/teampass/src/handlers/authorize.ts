import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authorizeHandler = new Hono().post(
  '/authorize',
  sValidator('json', v.object({ login: v.string(), password: v.string(), apikey: v.string() })),
  sValidator('form', v.object({ login: v.string(), password: v.string(), apikey: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
