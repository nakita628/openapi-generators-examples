import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const messagingHostedNumbersHandler = new Hono().delete(
  '/messaging_hosted_numbers/:id',
  sValidator('param', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
