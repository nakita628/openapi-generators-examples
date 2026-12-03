import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const triggersHandler = new Hono().get(
  '/triggers/status/:camera_name',
  sValidator('param', z.object({ camera_name: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
