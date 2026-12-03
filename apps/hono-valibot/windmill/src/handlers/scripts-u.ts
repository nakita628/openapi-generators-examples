import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const scriptsUHandler = new Hono().get(
  '/scripts_u/tokened_raw/:workspace/:token/:path',
  sValidator('param', v.object({ workspace: v.string(), token: v.string(), path: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
