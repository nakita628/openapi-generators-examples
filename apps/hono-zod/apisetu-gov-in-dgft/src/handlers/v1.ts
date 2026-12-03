import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono().get(
  '/v1/iec/:iec',
  sValidator('param', z.object({ iec: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
