import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhookDeleteJsonHandler = new Hono().delete(
  '/webhook.delete.json',
  sValidator('query', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
