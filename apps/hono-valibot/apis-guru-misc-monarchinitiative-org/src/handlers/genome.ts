import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  sValidator(
    'param',
    v.object({ build: v.string(), reference: v.string(), begin: v.string(), end: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
