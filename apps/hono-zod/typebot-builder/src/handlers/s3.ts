import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const s3Handler = new Hono().get(
  '/s3/private/:rest',
  sValidator('param', z.object({ rest: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
