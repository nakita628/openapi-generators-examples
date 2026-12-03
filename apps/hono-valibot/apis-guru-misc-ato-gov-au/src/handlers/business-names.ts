import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const businessNamesHandler = new Hono().get(
  '/business-names',
  sValidator('header', v.object({ apikey: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
