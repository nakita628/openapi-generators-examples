import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const daemonsHandler = new Hono().get(
  '/daemons/:daemon/token',
  sValidator('param', type({ daemon: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
