import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tagHandler = new Hono().get(
  '/tag/:name.json',
  sValidator('param', type({ name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
