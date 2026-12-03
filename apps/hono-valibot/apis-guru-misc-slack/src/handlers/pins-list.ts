import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pinsListHandler = new Hono().get(
  '/pins.list',
  sValidator('query', v.object({ token: v.string(), channel: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
