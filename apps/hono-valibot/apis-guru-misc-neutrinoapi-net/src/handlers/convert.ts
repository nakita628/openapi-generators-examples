import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const convertHandler = new Hono().get(
  '/convert',
  sValidator(
    'query',
    v.object({ 'from-value': v.string(), 'from-type': v.string(), 'to-type': v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
