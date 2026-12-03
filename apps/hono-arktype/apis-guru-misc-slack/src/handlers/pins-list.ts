import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pinsListHandler = new Hono().get(
  '/pins.list',
  sValidator('query', type({ token: 'string', channel: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
