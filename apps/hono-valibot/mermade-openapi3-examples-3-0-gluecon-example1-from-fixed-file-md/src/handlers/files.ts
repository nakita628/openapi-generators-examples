import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesHandler = new Hono().put(
  '/files/:filename',
  sValidator('param', v.object({ filename: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
