import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const businessNamesHandler = new Hono().get(
  '/business-names',
  sValidator('header', z.object({ apikey: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
