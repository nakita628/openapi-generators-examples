import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const starsUpdateHandler = new Hono().post(
  '/stars.update',
  sValidator('json', z.object({ id: z.uuid(), index: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
