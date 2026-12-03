import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const langHandler = new Hono().get(
  '/lang/:lang',
  sValidator('param', v.object({ lang: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
