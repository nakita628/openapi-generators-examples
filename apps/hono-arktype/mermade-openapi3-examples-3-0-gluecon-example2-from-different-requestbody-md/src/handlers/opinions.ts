import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const opinionsHandler = new Hono().post(
  '/opinions',
  sValidator('json', type('string')),
  (c) => { throw new Error('Not implemented') },
)
