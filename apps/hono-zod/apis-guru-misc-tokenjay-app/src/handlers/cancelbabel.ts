import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cancelbabelHandler = new Hono().get(
  '/cancelbabel/:boxId',
  sValidator('param', z.object({ boxId: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
