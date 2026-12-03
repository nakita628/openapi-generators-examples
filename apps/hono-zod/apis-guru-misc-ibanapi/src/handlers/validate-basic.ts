import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validateBasicHandler = new Hono().get(
  '/validate-basic',
  sValidator('query', z.object({ iban: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
