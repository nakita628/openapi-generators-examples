import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  sValidator('json', type({ 'url?': 'string.url' })),
  (c) => { throw new Error('Not implemented') },
)
