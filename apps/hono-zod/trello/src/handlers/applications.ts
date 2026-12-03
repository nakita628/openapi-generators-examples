import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const applicationsHandler = new Hono().get(
  '/applications/:key/compliance',
  sValidator('param', z.object({ key: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
