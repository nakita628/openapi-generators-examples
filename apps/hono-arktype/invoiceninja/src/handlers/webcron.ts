import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webcronHandler = new Hono().get(
  '/webcron',
  sValidator('header', type({ 'x-requested-with': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
