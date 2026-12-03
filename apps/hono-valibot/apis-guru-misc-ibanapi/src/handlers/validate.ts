import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const validateHandler = new Hono().get(
  '/validate',
  sValidator('query', v.object({ iban: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
