import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const daemonsHandler = new Hono().get(
  '/daemons/:daemon/token',
  sValidator('param', z.object({ daemon: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
