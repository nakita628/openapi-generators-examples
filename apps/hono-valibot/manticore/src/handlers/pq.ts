import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PercolateRequestSchema } from '../components'

export const pqHandler = new Hono().post(
  '/pq/:table/search',
  sValidator('param', v.object({ table: v.string() })),
  sValidator('json', PercolateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
