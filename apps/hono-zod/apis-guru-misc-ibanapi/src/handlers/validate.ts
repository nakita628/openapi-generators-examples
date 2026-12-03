import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validateHandler = new Hono().get(
  '/validate',
  sValidator('query', z.object({ iban: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
