import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getweatherzipcodeHandler = new Hono().get(
  '/getweatherzipcode',
  sValidator('query', z.object({ license: z.string(), zip: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
