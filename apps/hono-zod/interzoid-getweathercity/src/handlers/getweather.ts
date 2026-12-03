import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getweatherHandler = new Hono().get(
  '/getweather',
  sValidator('query', z.object({ license: z.string(), city: z.string(), state: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
