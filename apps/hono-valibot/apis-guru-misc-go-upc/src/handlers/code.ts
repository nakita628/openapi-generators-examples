import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const codeHandler = new Hono().get(
  '/code/:code',
  sValidator('param', v.object({ code: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
