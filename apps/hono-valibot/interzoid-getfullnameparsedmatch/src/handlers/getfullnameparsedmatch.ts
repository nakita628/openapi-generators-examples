import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getfullnameparsedmatchHandler = new Hono().get(
  '/getfullnameparsedmatch',
  sValidator(
    'query',
    v.object({ license: v.string(), firstname: v.string(), lastname: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
