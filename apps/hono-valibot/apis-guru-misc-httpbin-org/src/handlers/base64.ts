import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const base64Handler = new Hono().get(
  '/base64/:value',
  sValidator('param', v.object({ value: v.optional(v.string(), 'SFRUUEJJTiBpcyBhd2Vzb21l') })),
  (c) => { throw new Error('Not implemented') },
)
