import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validateEntityHandler = new Hono().post(
  '/validate-entity',
  sValidator('json', z.object({ location: z.string(), entity: z.record(z.string(), z.any()) })),
  (c) => { throw new Error('Not implemented') },
)
