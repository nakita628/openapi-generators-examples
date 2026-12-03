import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const convertcurrencyHandler = new Hono().get(
  '/convertcurrency',
  sValidator(
    'query',
    z.object({ license: z.string(), from: z.string(), to: z.string(), amount: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
