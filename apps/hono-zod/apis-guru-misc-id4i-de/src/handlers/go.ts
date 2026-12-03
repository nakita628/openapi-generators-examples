import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const goHandler = new Hono().get(
  '/go/:guid',
  sValidator('param', z.object({ guid: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
