import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const callsInfoHandler = new Hono().get(
  '/calls.info',
  sValidator('query', z.object({ id: z.string() })),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
