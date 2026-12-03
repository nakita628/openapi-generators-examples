import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const infoHandler = new Hono().get(
  '/info',
  sValidator('query', z.object({ site: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
