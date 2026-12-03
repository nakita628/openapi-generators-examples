import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const botsInfoHandler = new Hono().get(
  '/bots.info',
  sValidator('query', v.object({ token: v.string(), bot: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
