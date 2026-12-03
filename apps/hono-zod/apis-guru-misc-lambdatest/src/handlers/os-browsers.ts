import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const osBrowsersHandler = new Hono().get(
  '/os-browsers',
  sValidator('query', z.object({ os: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
