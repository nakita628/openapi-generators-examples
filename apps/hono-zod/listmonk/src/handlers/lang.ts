import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const langHandler = new Hono().get(
  '/lang/:lang',
  sValidator('param', z.object({ lang: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
