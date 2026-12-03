import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dialogOpenHandler = new Hono().get(
  '/dialog.open',
  sValidator('query', v.object({ dialog: v.string(), trigger_id: v.string() })),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
