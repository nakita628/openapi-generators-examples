import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PercolateRequestSchema } from '../components'

export const pqHandler = new Hono().post(
  '/pq/:table/search',
  tbValidator('param', Type.Object({ table: Type.String() })),
  tbValidator('json', PercolateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
