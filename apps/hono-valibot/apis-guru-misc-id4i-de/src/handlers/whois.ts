import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const whoisHandler = new Hono().get(
  '/whois/:id4n',
  sValidator('param', v.object({ id4n: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
