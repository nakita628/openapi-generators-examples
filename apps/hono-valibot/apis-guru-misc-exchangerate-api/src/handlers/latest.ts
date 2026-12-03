import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  sValidator('param', v.object({ base_currency: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
