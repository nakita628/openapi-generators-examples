import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const licensesHandler = new Hono().get(
  '/licenses',
  sValidator('header', type({ apikey: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
