import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const base64Handler = new Hono().get(
  '/base64/:value',
  sValidator('param', z.object({ value: z.string().default('SFRUUEJJTiBpcyBhd2Vzb21l') })),
  (c) => { throw new Error('Not implemented') },
)
