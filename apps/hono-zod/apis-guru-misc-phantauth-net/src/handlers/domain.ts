import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const domainHandler = new Hono().get(
  '/domain/:domainname',
  sValidator('param', z.object({ domainname: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
