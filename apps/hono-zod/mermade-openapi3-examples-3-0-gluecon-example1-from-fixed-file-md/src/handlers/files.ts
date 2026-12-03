import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesHandler = new Hono().put(
  '/files/:filename',
  sValidator('param', z.object({ filename: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
