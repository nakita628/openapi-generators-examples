import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const idsHandler = new Hono().get(
  '/ids',
  sValidator(
    'query',
    v.partial(v.object({ type: v.picklist(['health', 'cemetery', 'benefits', 'vet_center']) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
