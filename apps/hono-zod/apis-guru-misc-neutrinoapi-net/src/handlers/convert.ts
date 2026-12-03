import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const convertHandler = new Hono().get(
  '/convert',
  sValidator(
    'query',
    z.object({ 'from-value': z.string(), 'from-type': z.string(), 'to-type': z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
