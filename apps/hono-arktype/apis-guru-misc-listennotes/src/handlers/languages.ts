import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const languagesHandler = new Hono().get(
  '/languages',
  sValidator('header', type({ 'x-listenapi-key': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
