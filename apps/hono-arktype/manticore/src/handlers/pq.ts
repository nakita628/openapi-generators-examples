import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PercolateRequestSchema } from '../components'

export const pqHandler = new Hono().post(
  '/pq/:table/search',
  sValidator('param', type({ table: 'string' })),
  sValidator('json', PercolateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
