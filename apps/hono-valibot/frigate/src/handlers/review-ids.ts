import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reviewIdsHandler = new Hono().get(
  '/review_ids',
  sValidator('query', v.object({ ids: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
