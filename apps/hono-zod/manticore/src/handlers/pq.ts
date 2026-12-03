import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PercolateRequestSchema } from '../components'

export const pqHandler = new Hono().post(
  '/pq/:table/search',
  sValidator('param', z.object({ table: z.string() })),
  sValidator('json', PercolateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
