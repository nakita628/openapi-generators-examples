import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamHandler = new Hono().get(
  '/team/:teamname',
  sValidator('param', type({ teamname: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
