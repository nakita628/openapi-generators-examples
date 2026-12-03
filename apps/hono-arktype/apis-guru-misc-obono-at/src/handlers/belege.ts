import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const belegeHandler = new Hono().get(
  '/belege/:belegUuid',
  sValidator('param', type({ belegUuid: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
