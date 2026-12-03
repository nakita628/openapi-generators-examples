import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const globalpageloadHandler = new Hono().get(
  '/globalpageload',
  sValidator('query', z.object({ license: z.string(), origin: z.string(), url: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
