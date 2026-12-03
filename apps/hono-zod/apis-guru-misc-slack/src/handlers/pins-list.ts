import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pinsListHandler = new Hono().get(
  '/pins.list',
  sValidator('query', z.object({ token: z.string(), channel: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
