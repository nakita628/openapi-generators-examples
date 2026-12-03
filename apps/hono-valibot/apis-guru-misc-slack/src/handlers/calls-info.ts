import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const callsInfoHandler = new Hono().get(
  '/calls.info',
  sValidator('query', v.object({ id: v.string() })),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
