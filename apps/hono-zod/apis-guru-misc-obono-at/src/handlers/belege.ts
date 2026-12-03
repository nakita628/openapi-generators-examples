import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const belegeHandler = new Hono().get(
  '/belege/:belegUuid',
  sValidator('param', z.object({ belegUuid: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
