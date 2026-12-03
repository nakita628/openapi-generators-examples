import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const addressHandler = new Hono().get(
  '/:address',
  sValidator('param', z.object({ address: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
