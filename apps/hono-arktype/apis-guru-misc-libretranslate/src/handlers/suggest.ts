import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const suggestHandler = new Hono().post(
  '/suggest',
  sValidator('form', type('string')),
  (c) => { throw new Error('Not implemented') },
)
