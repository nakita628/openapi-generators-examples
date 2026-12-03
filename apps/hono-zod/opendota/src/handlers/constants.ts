import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const constantsHandler = new Hono().get(
  '/constants/:resource',
  sValidator('param', z.object({ resource: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
