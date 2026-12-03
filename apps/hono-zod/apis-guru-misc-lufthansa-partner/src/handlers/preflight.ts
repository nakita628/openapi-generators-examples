import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  sValidator('param', z.object({ ticketnumber: z.string() })),
  sValidator('query', z.object({ emailAddress: z.string() })),
  sValidator('header', z.object({ accept: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
