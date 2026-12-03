import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const daemonsHandler = new Hono().get(
  '/daemons/:daemon/token',
  sValidator('param', v.object({ daemon: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
