import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamInfoHandler = new Hono().get(
  '/team.info',
  sValidator('query', v.object({ token: v.string(), team: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
