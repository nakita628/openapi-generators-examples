import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const licensesHandler = new Hono().get(
  '/licenses',
  sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
  (c) => { throw new Error('Not implemented') },
)
