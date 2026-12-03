import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const idHandler = new Hono().get(
  '/:id/name',
  sValidator('param', z.object({ id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
