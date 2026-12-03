import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const swissHandler = new Hono().get(
  '/swiss/:id.trf',
  sValidator('param', z.object({ id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
