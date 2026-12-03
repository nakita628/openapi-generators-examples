import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const messagingHostedNumbersHandler = new Hono().delete(
  '/messaging_hosted_numbers/:id',
  sValidator('param', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
