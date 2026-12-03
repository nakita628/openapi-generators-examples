import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const whoisHandler = new Hono().get(
  '/whois/:id4n',
  sValidator('param', z.object({ id4n: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
